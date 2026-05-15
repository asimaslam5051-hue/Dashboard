const ProjectsPage = () => {
  const projects = [
    {
      title: "Dashboard",
      image:
        "https://framerusercontent.com/images/4mYEXU91rLBNKIW9k6hZh16l7Q.jpeg",
      link: "https://dashboard-j5z1.vercel.app/",
    },
    {
      title: "SaaS Landing Page",
      image:
        "https://framerusercontent.com/images/5Ra4AFZmEJOkMGLAEjkRXt2oqF4.png",
      link: "https://landin-page-uvzp.vercel.app/",
    },
    {
      title: "Kid Vault Landing Page",
      image: "https://digi-vaulet.vercel.app/images/image.jpg",
      link: "https://digi-vaulet.vercel.app/",
    },
    {
      title: "Blog Page",
      image:
        "https://www.creative-tim.com/twcomponents/svg/website-designer-bro-purple.svg",
      link: "https://blog-page-v1pw.vercel.app/",
    },
  ];

  return (
    <div className="min-h-screen bg-black p-10">
      <h1 className="mb-8 text-3xl font-bold text-white">
        All Projects
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#B6B4BD14] p-4 transition-all duration-300 hover:border-[#F46C38]"
          >
            {/* Image */}
            <div className="h-60 overflow-hidden rounded-xl">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="mt-4">
              <h3 className="text-xl font-bold text-white">
                {project.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;