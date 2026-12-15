import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UserContext from "../context/UserContext";

const UpdateCourse = () => {
  //pulls out the signed in user from context
  const { authUser } = useContext(UserContext);

  //sends the user to another page
  const navigate = useNavigate();

  //gets the course id from the url
  const { id } = useParams();

  //holds the course once it loads from the api
  const [course, setCourse] = useState(null);

  //holds any validation errors sent back from the api
  const [errors, setErrors] = useState([]);

  //refs connect to each form field so that what the user typed can be read
  const title = useRef(null);
  const description = useRef(null);
  const estimatedTime = useRef(null);
  const materialsNeeded = useRef(null);

  //gets the course from the api when the page loads or when the id changes
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/courses/${id}`);
        const data = await response.json();
        setCourse(data);
      } catch (error) {
        console.log("Error fetching course:", error);
      }
    };
    fetchCourse();
  }, [id]);

  //runs when the update course button is clicked
  const handleSubmit = async (event) => {
    //stops the browser from reloading the page
    event.preventDefault();

    //places the updated form values and the user id into one object for the api
    const updatedCourse = {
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
      //sends a put request to update this course, with the user's credentials in the header
      const response = await fetch(`http://localhost:5000/api/courses/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          Authorization: `Basic ${encodedCredentials}`,
        },
        body: JSON.stringify(updatedCourse),
      });

      //204 means the course was updated, so it returns them to the course detail page
      //400 means validation failed, so it saves the errors and scrolls to the top so they can be seen
      //anything else is unexpected, so it throws an error
      if (response.status === 204) {
        navigate(`/courses/${id}`);
      } else if (response.status === 400) {
        const data = await response.json();
        setErrors(data.errors);
        window.scrollTo(0, 0);
      } else {
        throw new Error();
      }
    } catch (error) {
      console.log(error);
    }
  };

  //cancel button returns the user to the course detail page without saving
  const handleCancel = (event) => {
    event.preventDefault();
    navigate(`/courses/${id}`);
  };

  //shows loading until the course data arrives
  if (!course) {
    return <p className="wrap">Loading...</p>;
  }

  return (
    <main>
      <div className="wrap">
        <h2>Update Course</h2>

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

        {/* defaultValue fills each field with the course's current info and still lets the user edit it */}
        <form onSubmit={handleSubmit}>
          <div className="main--flex">
            <div>
              <label htmlFor="courseTitle">Course Title</label>
              <input
                id="courseTitle"
                name="courseTitle"
                type="text"
                ref={title}
                defaultValue={course.title}
              />

              {/* shows the course owner's name */}
              <p>
                By {course.User.firstName} {course.User.lastName}
              </p>

              <label htmlFor="courseDescription">Course Description</label>
              <textarea
                id="courseDescription"
                name="courseDescription"
                ref={description}
                defaultValue={course.description}
              ></textarea>
            </div>
            <div>
              <label htmlFor="estimatedTime">Estimated Time</label>
              <input
                id="estimatedTime"
                name="estimatedTime"
                type="text"
                ref={estimatedTime}
                defaultValue={course.estimatedTime}
              />

              <label htmlFor="materialsNeeded">Materials Needed</label>
              <textarea
                id="materialsNeeded"
                name="materialsNeeded"
                ref={materialsNeeded}
                defaultValue={course.materialsNeeded}
              ></textarea>
            </div>
          </div>
          <button className="button" type="submit">
            Update Course
          </button>
          <button className="button button-secondary" onClick={handleCancel}>
            Cancel
          </button>
        </form>
      </div>
    </main>
  );
};

export default UpdateCourse;
