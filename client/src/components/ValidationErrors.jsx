//shows a list of validation errors, or nothing if there are nonenpm
const ValidationErrors = ({ errors }) => {
  //the prop is received
  if (errors.length === 0) {
    return null; //if there are no errors draw nothing
  }

  return (
    <div className="validation--errors">
      <h3>Validation Errors</h3>
      <ul>
        {errors.map((error, i) => (
          <li key={i}>{error}</li>
        ))}
      </ul>
    </div>
  );
};

export default ValidationErrors;
