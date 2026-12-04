import React from 'react'

function Courses() {
  const freeCourses = [
    {
      id: 1,
      name: 'HTML',
      price: "Free"
    },
    {
      id: 2,
      name: 'CSS',
      price: "Free"
    }

  ]
  const paidCourses = [
    {
      id: 1,
      name: 'React',
      price: "50 dooolar"
    },
    {
      id: 2,
      name: 'NodeJs',
      price: "20 dooler"
    }
  ]
  return (
    <div>
      <h1>Courses</h1>
      <FreeCourses courses={freeCourses} />
      <PaidCourses courses={paidCourses} />

    </div>
  )
}

function PaidCourses({courses}) {
  return (
    <div>
      <h1>Paid Courses</h1>
      {
        courses.map((course) => (
          <div key={course.id}>
            <p>{course.id}</p>
            <p>{course.name}</p>
            <p>{course.price}</p>
          </div>
        ))
      }
    </div>
  )
}

function FreeCourses({courses}) {
  return (
    <div>
      <h1>
        Free Courses
      </h1>
      {
        courses.map((course) => (
          <div key={course.id}>
            <p>{course.id}</p>
            <p>{course.name}</p>
            <p>{course.price}</p>
          </div>
        ))
      }
    </div>
  )
}

export default Courses
