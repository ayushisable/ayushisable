localStorage.clear()
const employees = [
    {
      "id": 1,
      "firstname": "Arjun",
      "email": "employee1@example.com",
      "password": "123",
      "taskCounts": {
        "active": 2,
        "newTask": 2,
        "failed": 1,
        "completed": 1
      },
      "tasks": [
        {
          "taskTitle": "Task 1",
          "taskDescription": "Complete the project report.",
          "taskDate": "2025-03-05",
          "category": "Work",
          "active": true,
          "newTask": true,
          "failed": false,
          "completed": false
        },
        {
          "taskTitle": "Task 2",
          "taskDescription": "Attend the team meeting.",
          "taskDate": "2025-03-04",
          "category": "Meeting",
          "active": true,
          "newTask": false,
          "failed": false,
          "completed": true
        },
        {
          "taskTitle": "Task 3",
          "taskDescription": "Submit the budget proposal.",
          "taskDate": "2025-03-06",
          "category": "Finance",
          "active": false,
          "newTask": true,
          "failed": true,
          "completed": false
        }
      ]
    },
    {
      "id": 2,
      "firstname": "Bhavna",
      "email": "employee2@example.com",
      "password": "123",
      "taskCounts": {
        "active": 2,
        "newTask": 2,
        "failed": 1,
        "completed": 1
      },
      "tasks": [
        {
          "taskTitle": "Task 1",
          "taskDescription": "Design the new logo.",
          "taskDate": "2025-03-05",
          "category": "Design",
          "active": true,
          "newTask": true,
          "failed": false,
          "completed": true
        },
        {
          "taskTitle": "Task 2",
          "taskDescription": "Prepare the presentation.",
          "taskDate": "2025-03-04",
          "category": "Work",
          "active": true,
          "newTask": false,
          "failed": false,
          "completed": false
        },
        {
          "taskTitle": "Task 3",
          "taskDescription": "Update the website content.",
          "taskDate": "2025-03-06",
          "category": "Development",
          "active": false,
          "newTask": true,
          "failed": true,
          "completed": false
        }
      ]
    },
    {
      "id": 3,
      "firstname": "Chirag",
      "email": "employee3@example.com",
      "password": "123",
      "taskCounts": {
        "active": 2,
        "newTask": 2,
        "failed": 1,
        "completed": 1
      },
      "tasks": [
        {
          "taskTitle": "Task 1",
          "taskDescription": "Research market trends.",
          "taskDate": "2025-03-05",
          "category": "Research",
          "active": true,
          "newTask": true,
          "failed": false,
          "completed": false
        },
        {
          "taskTitle": "Task 2",
          "taskDescription": "Draft the email campaign.",
          "taskDate": "2025-03-04",
          "category": "Marketing",
          "active": true,
          "newTask": false,
          "failed": false,
          "completed": true
        },
        {
          "taskTitle": "Task 3",
          "taskDescription": "Analyze customer feedback.",
          "taskDate": "2025-03-06",
          "category": "Feedback",
          "active": false,
          "newTask": true,
          "failed": true,
          "completed": false
        }
      ]
    },
    {
      "id": 4,
      "firstname": "Divya",
      "email": "employee4@example.com",
      "password": "123",
      "taskCounts": {
        "active": 2,
        "newTask": 2,
        "failed": 1,
        "completed": 1
      },
      "tasks": [
        {
          "taskTitle": "Task 1",
          "taskDescription": "Organize the workshop.",
          "taskDate": "2025-03-05",
          "category": "Event",
          "active": true,
          "newTask": true,
          "failed": false,
          "completed": false
        },
        {
          "taskTitle": "Task 2",
          "taskDescription": "Coordinate with the vendors.",
          "taskDate": "2025-03-04",
          "category": "Logistics",
          "active": true,
          "newTask": false,
          "failed": false,
          "completed": true
        },
        {
          "taskTitle": "Task 3",
          "taskDescription": "Prepare the workshop materials.",
          "taskDate": "2025-03-06",
          "category": "Materials",
          "active": false,
          "newTask": true,
          "failed": true,
          "completed": false
        }
      ]
    },
    {
      "id": 5,
      "firstname": "Esha",
      "email": "employee5@example.com",
      "password": "123",
      "taskCounts": {
        "active": 2,
        "newTask": 2,
        "failed": 1,
        "completed": 1
      },
      "tasks": [
        {
          "taskTitle": "Task 1",
          "taskDescription": "Test the new software.",
          "taskDate": "2025-03-05",
          "category": "Development",
          "active": true,
          "newTask": true,
          "failed": false,
          "completed": true
        },
        {
          "taskTitle": "Task 2",
          "taskDescription": "Fix the reported bugs.",
          "taskDate": "2025-03-04",
          "category": "Bug Fix",
          "active": true,
          "newTask": false,
          "failed": false,
          "completed": false
        },
        {
          "taskTitle": "Task 3",
          "taskDescription": "Document the new features.",
          "taskDate": "2025-03-06",
          "category": "Documentation",
          "active": false,
          "newTask": true,
          "failed": true,
          "completed": false
        }
      ]
    }
  ];
  
  
  const admin = [ {
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }]

export const setLocalStorage =() =>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage =()=>{
   const employees  = JSON.parse(localStorage.getItem('employees'))
   const admin  = JSON.parse(localStorage.getItem('admin'))
   
   return {employees,admin}
}
