const menuList = [
    {
        title: "首页",
        index: "/home",//
        icon: "House",
        isPublic: true,
    },
    {
        title: "用户管理",
        index: "/user",//
        icon: "user",
        
    },
    {
        title: "角色管理",
        index: "/role",//
        icon: "Paperclip",
      
    },
    {
        title: "学员",
        index: "/students",//
        icon: "location",
        children: [
            {
                title: "学校管理",
                index: "/school",//
                icon: "School",
            },
            {
                title: "专业管理",
                index: "/majors",//
                icon: "Reading",
            },
            {
                title: "班级管理",
                index: "/class",//
                icon: "EditPen",
            },
            {
                title: "学生管理",
                index: "/student",//
                icon: "Eleme",
            }
        ]
    }
];
export default menuList