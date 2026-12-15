import { useContext, useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import ReactMarkdown from "react-markdown";
import UserContext from "../context/UserContext";

const CourseDetail = () => {
  //reads the id from the url
  const { id } = useParams();

  //pulls out the signed in user from context
  const { authUser } = useContext(UserContext);

  //sends the user to another page
  const navigate = useNavigate();
  //the course starts at nothing b/c this is one object not a list
  const [course, setCourse] = useState(null);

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
    //fetch again whenever id changes
  }, [id]);

  //runs when the delete course button is clicked
  const handleDelete = async () => {
    //encodes the user's email and password for basic auth
    const encodedCredentials = btoa(
      `${authUser?.emailAddress}:${authUser?.password}`
    );

    try {
      //sends a delete request for this course, with the user's credentials in the header
      const response = await fetch(`http://localhost:5000/api/courses/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Basic ${encodedCredentials}`,
        },
      });

      //204 means the course was deleted, so it returns them to the homepage
      if (response.status === 204) {
        navigate("/");
      } else {
        throw new Error();
      }
    } catch (error) {
      console.log(error);
    }
  };

  //shows ...loading until the data arrives
  if (!course) {
    return <p className="wrap">Loading...</p>;
  }

  return (
    <main>
      <div className="actions--bar">
        <div className="wrap">
          {/*only shows update and delete if the signed in user owns this course*/}
          {authUser && authUser.id === course.userId && (
            <>
              <Link className="button" to={`/courses/${id}/update`}>
                Update Course
              </Link>
              <button className="button" type="button" onClick={handleDelete}>
                Delete Course
              </button>
            </>
          )}
          <Link className="button button-secondary" to="/">
            Return to List
          </Link>
        </div>
      </div>

      <div className="wrap">
        <h2>Course Detail</h2>
        <form>
          <div className="main--flex">
            <div>
              <h3 className="course--detail--title">Course</h3>
              <h4 className="course--name">{course.title}</h4>
              <p>
                By {course.User.firstName} {course.User.lastName}
              </p>
              <ReactMarkdown>{course.description}</ReactMarkdown>
            </div>
            <div>
              <h3 className="course--detail--title">Estimated Time</h3>
              <p>{course.estimatedTime}</p>

              <h3 className="course--detail--title">Materials Needed</h3>
              <div className="course--detail--list">
                <ReactMarkdown>{course.materialsNeeded}</ReactMarkdown>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CourseDetail;
