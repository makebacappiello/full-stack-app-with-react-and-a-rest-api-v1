import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserContext from "../context/UserContext";

const CreateCourse = () => {
  //pulls out the signed in user from context
  const { authUser } = useContext(UserContext);

  //sends the user to another page
  const navigate = useNavigate();

  //refs connect to each form field so that what the user typed can be read
  const title = useRef(null);
  const description = useRef(null);
  const estimatedTime = useRef(null);
  const materialsNeeded = useRef(null);

  //holds any validation errors sent back from the api
  const [errors, setErrors] = useState([]);

  //runs when the create course button is clicked
  const handleSubmit = async (event) => {
    //stops the browser from reloading the page
    event.preventDefault();

    //places the form values and the user id into one object for the api
    const course = {
      title: title.current.value,
      description: description.current.value,
      estimatedTime: estimatedTime.current.value,
      materialsNeeded: materialsNeeded.current.value,
      userId: authUser?.id,
    };

    //encodes the user's email and password for basic auth
    //?. keeps the page from crashing if no user is signed in
    const encodedCredentials = btoa(
      `${authUser?.emailAddress}:${authUser?.password}`
    );

    try {
      //sends a post request to create the course, with the user's credentials in the header
      const response = await fetch("http://localhost:5000/api/courses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          Authorization: `Basic ${encodedCredentials}`,
        },
        body: JSON.stringify(course),
      });

      //201 means the course was created, so it returns them to the homepage
      //400 means validation failed, so it saves the errors to show on the page
      //anything else is unexpected, so it throws an error
      if (response.status === 201) {
        navigate("/");
      } else if (response.status === 400) {
        const data = await response.json();
        setErrors(data.errors);
      } else {
        throw new Error();
      }
    } catch (error) {
      console.log(error);
    }
  };

  //cancel button returns the user to the homepage without saving
  const handleCancel = (event) => {
    event.preventDefault();
    navigate("/");
  };

  return (
    <main>
      <div className="wrap">
        <h2>Create Course</h2>

        {/* only shows the error box if there are validation errors */}
        {errors.length > 0 && (
          <div className="validation--errors">
            <h3>Validation Errors</h3>
            <ul>
              {errors.map((error, i) => (
                <li key={i}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="main--flex">
            <div>
              <label htmlFor="courseTitle">Course Title</label>
              <input
                id="courseTitle"
                name="courseTitle"
                type="text"
                ref={title}
              />

              {/* shows the signed in user's name as the course owner */}
              <p>
                By {authUser?.firstName} {authUser?.lastName}
              </p>

              <label htmlFor="courseDescription">Course Description</label>
              <textarea
                id="courseDescription"
                name="courseDescription"
                ref={description}
              ></textarea>
            </div>
            <div>
              <label htmlFor="estimatedTime">Estimated Time</label>
              <input
                id="estimatedTime"
                name="estimatedTime"
                type="text"
                ref={estimatedTime}
              />

              <label htmlFor="materialsNeeded">Materials Needed</label>
              <textarea
                id="materialsNeeded"
                name="materialsNeeded"
                ref={materialsNeeded}
              ></textarea>
            </div>
          </div>
          <button className="button" type="submit">
            Create Course
          </button>
          <button className="button button-secondary" onClick={handleCancel}>
            Cancel
          </button>
        </form>
      </div>
    </main>
  );
};

export default CreateCourse;
