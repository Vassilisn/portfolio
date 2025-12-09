import img1 from "../assets/thesis.png";
import img2 from "../assets/portfolio.png";
import img3 from "../assets/fitapp.png";
import img4 from "../assets/underprojects.png";

const projects = [
    {
        id: 1,
        title: "Implementation and verification of adaptive indexes",
        category: "Thesis",
        description: "A stochastic algorithm that dynamically reorganizes data",
        tech: ["C", "C++", "Real World Data", "Performance"],
        image: img1,
        details: "Database cracking is a technique that dynamically reorganizes data to enhance query performance over time. It does this by partitioning and reordering data based on incoming queries, without needing prior knowledge of the query workload.",
        link: "https://github.com/Vassilisn/Diploma-Thesis"
    },
    {
        id: 2,
        title: "Personal Portfolio",
        category: "Web App",
        description: "Beautiful, performant web application",
        tech: ["React", "Tailwind css", "Framer Motion", "Responsive Design"],
        image: img2,
        details: "A modern, performant personal portfolio built with cutting-edge web technologies to demonstrate both technical expertise and design sensibility. This portfolio isn't just a collection of projects, it's a live demonstration of my ability to build production-ready applications with attention to detail, performance, and user experience.",
        link: "https://github.com/Vassilisn/portfolio"
    },
    {
        id: 3,
        title: "Fit App",
        category: "Web App",
        description: "A web application where you can store your favorite workouts and keep track of them",
        tech: ["Java", "Spring Boot", "Jpa Repository", "MySQL", "Spring Security"],
        image: img3,
        details: "A full-stack workout tracking application built with Spring Boot and modern Java technologies, demonstrating robust backend architecture. Implemented comprehensive security using Spring Security 6 with JWT authentication and authorization, building RESTful endpoints protected by role-based access control.",
        link: "https://github.com/Vassilisn/GetFitApplication"
    },
    {
        id: 4,
        title: "Undergraduate Projects",
        category: "General",
        description: "Complex Data Management, Software Development (Java, Spring, Hibernate), Information Retrieval, Computer Vision etc.",
        tech: ["Python", "Java", "Spring Boot", "Jupyter"],
        image: img4,
        details: "Different projects for different fields throughout my academic journey.",
        link: "https://github.com/Vassilisn/Projects"
    }
];

export default projects;