import React from 'react'

const projects = [
  {
    title: "Codeaz",
    description: "Compare your CP perfomance on different platforms and with your competitors",
    link: "https://codaez.onrender.com/dashboard"
  },
  {
    title: "eNursery",
    description: "A platform where nursery owners can sell their plants online",
    link: "https://e-nursery.vercel.app/"
  },
  {
    title: "Admin Dashboard",
    description: "Login to app and analyze the data as per your choice",
    link: "https://onrender.com/"
  },
  {
    title: "Vectora",
    description: "Build pipelines according to the way you want your data to be processed",
    link: "https://vectora-q8qe.onrender.com/"
  },
  {
    title: "Notepad",
    description: "Manage your personal notes via this app",
    link: "https://signsetu.onrender.com/login"
  }
  // Add more projects as needed
];

const Projects = () => (
    <div className="container mx-auto max-w-6xl px-4">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
            {/* <img src={project.thumbnail} alt={project.title} className="w-full h-48 object-cover" /> */}
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
              {/* <span className="text-sm text-blue-600 font-semibold mb-2">{project.role}</span> */}
              <p className="text-gray-700 mb-4 flex-1">{project.description}</p>
              {/* <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map(t => (
                  <span key={t} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium">{t}</span>
                ))}
              </div> */}
              <div className="flex gap-3">
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm font-semibold">Live</a>
                {/* <a href={project.repo} target="_blank" rel="noopener noreferrer" className="border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition text-sm font-semibold">Repo</a> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
);

export default Projects;