"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Home, User, Briefcase, Code, Mail, Github, Linkedin, Twitter } from "lucide-react";

const items = [
  {
    title: "Home",
    url: "#home",
    icon: Home,
  },
  {
    title: "About",
    url: "#about",
    icon: User,
  },
  {
    title: "Skills",
    url: "#skills",
    icon: Code,
  },
  {
    title: "Projects",
    url: "#projects",
    icon: Briefcase,
  },
  {
    title: "Contact",
    url: "#contact",
    icon: Mail,
  },
];

const socialItems = [
  {
    title: "GitHub",
    url: "https://github.com/yourusername",
    icon: Github,
  },
  {
    title: "LinkedIn",
    url: "https://linkedin.com/in/yourusername",
    icon: Linkedin,
  },
  {
    title: "Twitter",
    url: "https://twitter.com/yourusername",
    icon: Twitter,
  },
];

export default function PortfolioPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full font-sans bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
        <Sidebar className="w-64 border-r">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-lg font-bold mb-4">
                Your Portfolio
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <a href={item.url} className="flex items-center gap-2">
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            
            <SidebarGroup>
              <SidebarGroupLabel>Social Links</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {socialItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <a 
                          href={item.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                        >
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        
        <main className="flex-1 p-8">
          {/* Your portfolio content goes here */}
          <section id="home" className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">Welcome to My Portfolio</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                iOS Developer & Designer
              </p>
            </div>
          </section>
          
          <section id="about" className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">About Me</h2>
              <p className="text-lg max-w-2xl">
                Passionate iOS developer with expertise in Swift, SwiftUI, and creating 
                beautiful, functional mobile applications.
              </p>
            </div>
          </section>
          
          <section id="skills" className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">My Skills</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Swift', 'SwiftUI', 'UIKit', 'Core Data', 'Firebase', 'Xcode'].map((skill) => (
                  <div key={skill} className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </section>
          
          <section id="projects" className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">My Projects</h2>
              <p className="text-lg">Your iOS app projects will go here</p>
            </div>
          </section>
          
          <section id="contact" className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
              <p className="text-lg">Contact form or information here</p>
            </div>
          </section>
        </main>
      </div>
    </SidebarProvider>
  );
}