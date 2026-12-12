export const getApiErrorMessage = (error: unknown): string => {
  if (typeof error === "string") return error;
  if (error instanceof Error) return error.message;
  if (typeof error !== "object" || error === null) return "Request failed";

  const candidate = error as {
    data?: { message?: unknown };
    message?: unknown;
  };
  if (typeof candidate.data?.message === "string") {
    return candidate.data.message;
  }
  if (typeof candidate.message === "string") return candidate.message;
  return "Request failed";
};
