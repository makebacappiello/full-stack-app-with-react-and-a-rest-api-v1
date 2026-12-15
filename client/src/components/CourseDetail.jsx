import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import ReactMarkdown from "react-markdown";

const CourseDetail = () => {
  //reads the id from the url
  const { id } = useParams();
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

  //shows ...loading until the data arrives
  if (!course) {
    return <p className="wrap">Loading...</p>;
  }

  return (
    <main>
      <div className="actions--bar">
        <div className="wrap">
          <Link className="button" to={`/courses/${id}/update`}>
            Update Course
          </Link>
          <button className="button" type="button">
            Delete Course
          </button>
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
