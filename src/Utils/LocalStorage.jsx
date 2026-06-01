const employees = [
  {
    id: 1,
    fullname: "Rahul",
    email: "rahul@company.com",
    password: "rahul123",
    taskCount: {
      newTask: 2,
      failed: 0,
      complete: 1,
      active: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        complete: false,
        failed: false,
        title: "Fix Login Bug",
        description: "Resolve authentication issue in login page",
        taskDate: "2026-05-30",
        category: "Development"
      },
      {
        active: false,
        newTask: true,
        complete: true,
        failed: false,
        title: "Update Dashboard UI",
        description: "Improve dashboard responsiveness",
        taskDate: "2026-05-28",
        category: "UI/UX"
      }
    ]
  },
  {
    id: 2,
    fullname: "Priya",
    email: "priya@company.com",
    password: "priya123",
    taskCount: {
      newTask: 1,
      failed: 1,
      complete: 1,
      active: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        complete: false,
        failed: false,
        title: "Create API Integration",
        description: "Integrate employee data API",
        taskDate: "2026-05-31",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        failed: true,
        title: "Test Payment Module",
        description: "Run payment gateway test cases",
        taskDate: "2026-05-27",
        category: "Testing"
      }
    ]
  },
  {
    id: 3,
    fullname: "Amit",
    email: "amit@company.com",
    password: "amit123",
    taskCount: {
      newTask: 0,
      failed: 0,
      complete: 1,
      active: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        complete: false,
        failed: false,
        title: "Optimize Database",
        description: "Improve query performance",
        taskDate: "2026-06-01",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        failed: false,
        title: "Deploy New Build",
        description: "Push latest build to production",
        taskDate: "2026-05-29",
        category: "Deployment"
      }
    ]
  },
  {
    id: 4,
    fullname: "Neha",
    email: "neha@company.com",
    password: "neha123",
    taskCount: {
      newTask: 1,
      failed: 1,
      complete: 0,
      active: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        complete: false,
        failed: false,
        title: "Design Landing Page",
        description: "Create landing page wireframe",
        taskDate: "2026-06-02",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        complete: false,
        failed: true,
        title: "Client Feedback Update",
        description: "Apply requested UI changes",
        taskDate: "2026-05-26",
        category: "Client Work"
      }
    ]
  },
  {
    id: 5,
    fullname: "Vikas",
    email: "vikas@company.com",
    password: "vikas123",
    taskCount: {
      newTask: 1,
      failed: 0,
      complete: 1,
      active: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        complete: false,
        failed: false,
        title: "Write Documentation",
        description: "Prepare project setup guide",
        taskDate: "2026-06-03",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        failed: false,
        title: "Refactor Components",
        description: "Clean reusable React components",
        taskDate: "2026-05-25",
        category: "Refactoring"
      }
    ]
  }
];

  const admin = [
      {
         "id" :1,
         "fullname":"Anshul",
         "email": "anshul.bansal@gmail.com",
         "password": "anshul@123"
      }
  ]

export const setLocalStroage = ()=>{
      if (!localStorage.getItem('employees')) {
            localStorage.setItem('employees', JSON.stringify(employees));
      }
      if (!localStorage.getItem('admin')) {
            localStorage.setItem('admin', JSON.stringify(admin));
      }
}

export const getLocalStroage = ()=>{
    const employees =  JSON.parse( localStorage.getItem('employees'));
    const admin = JSON.parse(localStorage.getItem('admin'));
    

    return {employees,admin}

}