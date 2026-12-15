import React, { useEffect, useState } from "react";
import { BsFillLaptopFill, BsPhoneFill } from "react-icons/bs";
import { assets } from "@assets/assets";
import { useAppContext } from "@hooks/ContextHook";
import UpdatePasswordTab from "./update/UpdatePasswordTab";
import DeleteAccountTab from "./update/DeleteAccountTab";
import { authClient } from "../../../lib/auth-client";
import { UAParser, type IResult } from "ua-parser-js";

const SecurityDetails = () => {
  const { setManageAccount } = useAppContext();
  const [clickOnUpdatePassword, setClickOnUpdatePassword] = useState(false);
  const [clickOnDeleteAccount, setClickOnDeleteAccount] = useState(false);

  const { data: session } = authClient.useSession();

  const [userAgentResult, setUserAgentResult] = useState<IResult>();
  const [osInfo, setOsInfo] = useState("Detecting...");

  useEffect(() => {
    let isMounted = true;

    async function detectOS() {
      const parser = new UAParser(session?.session?.userAgent as string);
      const result = parser.getResult();
      const allSession = await authClient.listSessions();

      console.log(allSession);
      console.log(result);

      const os = await parser.getOS().withClientHints();

      console.log(os);

      if (isMounted) {
        setUserAgentResult(result);
        setOsInfo(`${os.name ?? "Unknown"} ${os.version ?? ""}`.trim());
      }
    }

    detectOS();
    return () => {
      isMounted = false;
    };
  }, [setOsInfo, session?.session?.userAgent]);

  console.log(session?.session);

  return (
    <div className="flex flex-col">
      <div className="flex px-3 sm:px-5 w-full justify-between items-center">
        <h2 className=" text-lg font-semibold">Security</h2>
        <img
          src={assets.cross_icon}
          alt=""
          className="size-3 cursor-pointer"
          onClick={() => setManageAccount(false)}
        />
      </div>

      {/* desktop view */}
      {/* password */}
      <div className="grid grid-cols-[35%_65%] gap-2 w-full p-5 items-center">
        <h4 className="text-sm font-medium">Password</h4>
        <span>
          <button
            className=" text-sm font-medium cursor-pointer"
            onClick={() => setClickOnUpdatePassword(true)}
          >
            Set password
          </button>
        </span>
      </div>
      {clickOnUpdatePassword && (
        <UpdatePasswordTab
          setClickOnUpdatePassword={setClickOnUpdatePassword}
        />
      )}

      {/* active devices */}
      <div className="grid grid-cols-[35%_65%] gap-2 w-full p-5 items-start">
        <h4 className="text-sm font-medium">Active Devices</h4>
        <div className="flex flex-col gap-1 items-start">
          <div className="flex gap-1 items-center">
            {userAgentResult?.device ? (
              userAgentResult?.device?.type ? (
                <BsPhoneFill className="size-5" />
              ) : (
                <BsFillLaptopFill className="size-5" />
              )
            ) : (
              <div className="h-5 w-4 bg-gray-200 animate-pulse"></div>
            )}
            <p className="ml-1 text-sm font-normal ">{osInfo}</p>
            <span className="py-0.5 px-1 rounded bg-blue-100/80 text-[10px]">
              This devices
            </span>
          </div>
          <div>
            <p className="text-[13px] text-gray-800/70">
              {userAgentResult?.browser?.name ? (
                <p>
                  {userAgentResult?.browser?.name} &mdash;{" "}
                  {userAgentResult?.browser?.version} <br />
                </p>
              ) : (
                <p>Detecting...</p>
              )}
              {session?.session?.ipAddress && (
                <>
                  `${session?.session?.ipAddress} (${userAgentResult?.ua})`{" "}
                  <br />
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* delete accounts */}
      <div className="grid grid-cols-[35%_65%] gap-2 w-full p-5 items-center">
        <h4 className="text-sm font-medium">Delete account</h4>
        <span>
          <button
            className="text-sm font-medium cursor-pointer text-red-800/70"
            onClick={() => setClickOnDeleteAccount(true)}
          >
            Delete account
          </button>
        </span>
      </div>
      {clickOnDeleteAccount && (
        <DeleteAccountTab setClickOnDeleteAccount={setClickOnDeleteAccount} />
      )}
    </div>
  );
};

export default SecurityDetails;
