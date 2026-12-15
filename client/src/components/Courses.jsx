import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Courses = () => {
  //an array for keeping the courses when the api answers
  const [courses, setCourses] = useState([]);

  //fetch once when the page loads
  useEffect(() => {
    const fetchCourses = async () => {
      //if
      try {
        //GET-ting the data to the api
        const response = await fetch("http://localhost:5000/api/courses");
        //turn the response into a javascript array
        const data = await response.json();
        //saves the array in a state
        setCourses(data);
        //if something goes wrong throw this error
      } catch (error) {
        console.log("Error fetching courses:", error);
      }
    };
    fetchCourses();
  }, []);

  return (
    <main>
      <div className="wrap main--grid">
        {courses.map(
          (
            course //loop through the array and make a <Link> card for each course
          ) => (
            <Link
              //give each course a unique id
              key={course.id} //shows the course's title
              className="course--module course--link"
              //build each link from the course's id
              to={`/courses/${course.id}`}
            >
              <h2 className="course--label">Course</h2>
              <h3 className="course--title">{course.title}</h3>
            </Link>
          )
        )}
        <Link
          className="course--module course--add--module"
          to="/courses/create"
        >
          <span className="course--add--title">
            <svg
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              viewBox="0 0 13 13"
              className="add"
            >
              <polygon points="7,6 7,0 6,0 6,6 0,6 0,7 6,7 6,13 7,13 7,7 13,7 13,6 "></polygon>
            </svg>
            New Course
          </span>
        </Link>
      </div>
    </main>
  );
};

export default Courses;
