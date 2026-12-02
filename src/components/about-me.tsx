export default function AboutMe() {
   return (
      <section className="px-18 py-16">
         <div className="mx-auto">
            <div className="space-y-12">
               {/* Header */}
               <div className="space-y-4 text-center">
                  <h1 className="text-4xl md:text-5xl">About me</h1>
                  <div className="mx-auto h-0.5 w-40 bg-purple-600 md:w-64"></div>
               </div>

               {/* Content Grid */}
               <div className="grid gap-12 md:grid-cols-2">
                  {/* Left Colomns */}
                  <div className="space-y-6">
                     <p className="leading-relaxed font-light text-gray-300">
                        Hello, I&apos;m Vahab, an ICT student at{" "}
                        <a
                           href="https://www.jamk.fi/en"
                           target="_blank"
                           className="text-purple-400 underline transition-colors hover:text-purple-300"
                        >
                           Jamk University of Applied Sciences
                        </a>
                        , graduating soon. I&apos;m currently doing my advanced
                        training period as a developer at Musicinfo, where I
                        work on an Angular and TypeScript distribution platform
                        together with the team, through pull requests and code
                        review.
                     </p>
                     <p className="leading-relaxed font-light text-gray-300">
                        My journey into development began with curiosity about
                        how to make websites interactive. That led me deep into
                        the JavaScript ecosystem, where I build interfaces with
                        React, Next.js and TypeScript, and later into Angular at
                        Musicinfo. I started my training period by evaluating
                        MCP for AI-assisted frontend development: I built an
                        artist analytics page on my own, with an interactive
                        world map, and it was later merged into the platform.
                     </p>
                     <p className="leading-relaxed font-light text-gray-300">
                        What drives me is learning and trying new ways of
                        working. Over the past months I&apos;ve been bringing AI
                        into my daily workflow, setting up MCP tools and
                        guardrails so that AI-generated code follows real
                        project standards, and testing what AI does well and
                        where it still needs a human. I like experimenting,
                        breaking things in a safe place, and sharing what I
                        learn with the team.
                     </p>
                     <p className="leading-relaxed font-light text-gray-300">
                        For me, development isn&apos;t just about writing code.
                        It&apos;s about understanding the problem, choosing the
                        right tools, and building something that works well for
                        the people using it. I&apos;m excited to keep growing as
                        a developer, learn from the people around me, and
                        contribute to products that make a difference.
                     </p>
                  </div>

                  {/* Right Columns */}
                  <div className="space-y-6">
                     <h2 className="mb-4 text-2xl font-medium text-white">
                        How I Add Value
                     </h2>

                     <div className="space-y-4">
                        <div className="border-l-4 border-purple-600 pl-4">
                           <h3 className="font-medium text-white">
                              Always Learning
                           </h3>
                           <p className="text-sm text-gray-400">
                              I&apos;m constantly exploring new tools,
                              frameworks, and best practices to keep improving.
                           </p>
                        </div>
                        <div className="border-l-4 border-purple-600 pl-4">
                           <h3 className="font-medium text-white">
                              AI with Guardrails
                           </h3>
                           <p className="text-sm text-gray-400">
                              I turn team standards and lint rules into
                              guardrails, so AI-generated code follows project
                              conventions.
                           </p>
                        </div>
                        <div className="border-l-4 border-purple-600 pl-4">
                           <h3 className="font-medium text-white">
                              Team Player
                           </h3>
                           <p className="text-sm text-gray-400">
                              I work through pull requests and code review, and
                              I share what I learn.
                           </p>
                        </div>
                        <div className="border-l-4 border-purple-600 pl-4">
                           <h3 className="font-medium text-white">
                              Problem-Solving
                           </h3>
                           <p className="text-sm text-gray-400">
                              Tackling challenges with logical thinking and
                              creativity.
                           </p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
