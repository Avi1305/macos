import React from 'react'
import Macwindows from './Macwindows'
import Terminal from 'react-console-emulator'
import './cli.scss'

const Cli = ({windowName,setWindowsState}) => {

    const commands = {
        
        about: {
            description: 'About me',
            usage: 'about',
            fn: () => `
Hi, I'm Avinash 👋
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Full Stack Developer (MERN)
Passionate about System Design & AI
Currently building scalable backend systems and solving problems.

I love creating beautiful, functional web applications that help people solve real problems.
            `
        },
        projects: {
            description: 'View my featured projects',
            usage: 'projects',
            fn: () => `
Featured Projects:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
▸ Task Manager App
  A full-stack task management application with real-time updates
  Tech: React, Node.js, MongoDB, Socket.io

▸ Social Media Feed
  Dynamic social feed with infinite scrolling
  Tech: MERN Stack, Redux, Tailwind CSS

▸ E-commerce Platform
  Complete e-commerce solution with payment integration
  Tech: React, Express, MongoDB, Stripe

▸ Portfolio Website
  This beautiful portfolio you're viewing right now!
  Tech: React, Vite, SCSS
            `
        },
        skills: {
            description: 'Check my technical skills',
            usage: 'skills',
            fn: () => `
Technical Skills:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Frontend   → React, JavaScript, SCSS, Tailwind CSS, Vite
Backend    → Node.js, Express, REST APIs, GraphQL
Database   → MongoDB, MySQL, Firebase
Tools      → Git, Docker, VS Code, Postman
Concepts   → Web Security, System Design, OOP, Data Structures

Try 'experience' to see how I've applied these skills!
            `
        },
        experience: {
            description: 'My professional experience',
            usage: 'experience',
            fn: () => `
Professional Experience:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📌 Full Stack Developer (Cohort 2 - Current)
   Building scalable applications with modern tech stack
   Working on backend system design and optimization

📌 Previous Role - Web Developer
   Developed responsive web applications
   Collaborated with cross-functional teams
   Improved app performance by 40%

📌 Intern - Software Development
   Learned MERN stack from scratch
   Contributed to production code
   Mentored 2 junior developers
            `
        },
        contact: {
            description: 'Get in touch with me',
            usage: 'contact',
            fn: () => `
Contact Information:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📧 Email      : avinash@example.com
📱 Phone      : +91 98765-43210
🐙 GitHub     : github.com/avinashsutar
💼 LinkedIn   : linkedin.com/in/avinashsutar
🌐 Website    : avinashsutar.dev
📍 Location   : India

Feel free to reach out! I'm always open to new opportunities and collaborations.
            `
        },
        socials: {
            description: 'Connect with me on social media',
            usage: 'socials',
            fn: () => `
Social Media:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🐙 GitHub     : https://github.com/avinashsutar
💼 LinkedIn   : https://linkedin.com/in/avinashsutar
🐦 Twitter    : https://twitter.com/avinashsutar
📸 Instagram  : https://instagram.com/avinashsutar
💻 Portfolio  : https://avinashsutar.dev

Let's connect and grow together!
            `
        },
        resume: {
            description: 'Download my resume',
            usage: 'resume',
            fn: () => `
Resume:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📄 Downloading resume...
✓ Resume downloaded successfully!

Open the file to view my complete resume with detailed experience,
projects, certifications, and achievements.
            `
        },
        whoami: {
            description: 'Display current user',
            usage: 'whoami',
            fn: () => 'avinashsutar'
        },
        date: {
            description: 'Show current date and time',
            usage: 'date',
            fn: () => new Date().toString()
        },
        echo: {
            description: 'Echo a passed string',
            usage: 'echo <string>',
            fn: (...args) => args.join(' ')
        }
    }

    const welcomeMessage = `

                  Welcome to My Portfolio!                         
                                                                 
  Hi, I'm Avinash! | Full Stack Developer | System Designer     
                                                                
  Type 'help' to see all available commands →                   

    `

    return (
        <Macwindows width='40vw' windowName={windowName} setWindowsState={setWindowsState}>
            <div className="cli-window">
                <Terminal
                    commands={commands}
                    welcomeMessage={welcomeMessage}
                    promptLabel={'avinashsutar:~$'}
                    promptLabelStyle={{ color: "#41ff2b" }} >

                </Terminal>
            </div>
        </Macwindows>
    )
}

export default Cli