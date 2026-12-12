const TestForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("SUBMITTED!");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Test input" />

        <button type="submit">Submit Test</button>
      </form>
    </div>
  );
};

export default TestForm;
