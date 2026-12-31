let students=[
    {
        name:"Hari",
        marks:[85,90,78,92,88]
    },
    {
        name:"Arun",
        marks:[70,75,80,65,72]
    },
    {
        name: "Priya",
        marks:[95,92,98,90,96]
    },
    {
        name: "Kumar",
        marks: [60,65,55,70,68]
    }
];
//creating report cards 
let reportcards=students.map(function(student){
    let total=student.marks.reduce(function(sum,mark){
        return sum+mark;
    },0);
    let average=total/student.marks.length;
    let grade;
    if(average >= 90){
        grade="A";
    }
    else if(average >= 80){
        grade="B";
    }
    else if(average >= 70){
        grade="C";
    }
    else if(average >= 60){
        grade="D";
    }
    else if(average >= 50){
        grade= "E";
    }
    else{
        grade="F";
    }
    return{
        name:student.name,
        marks:student.marks,
        total:total,
        average:average,
        grade:grade
    };
});
console.log("STUDENT REPORT CARD");
reportcards.forEach(function(student){
    console.log("----------------------");
    console.log("Name:", student.name);
    console.log("Marks:", student.marks);
    console.log("Total:", student.total);
    console.log("Average:", student.average);
    console.log("Grade:", student.grade);
});
//Finding topper
let topper=reportcards.reduce(function(highest,student){
    if(student.total>highest.total){
        return student;
    }
    return highest;
});
console.log("----------------------");
console.log("TOPPER:", topper.name);
console.log("Highest Marks:", topper.total);
let highscorers=reportcards.filter(function(student){
    return student.average > 80;
});
console.log("Students scoring above 80:", highscorers);