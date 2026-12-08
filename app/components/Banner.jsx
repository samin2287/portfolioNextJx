import React from "react";
import Container from "./Container";
import SocialLink from "./SocialLink";
import Button from "./Button";
import Image from "next/image";

const Banner = () => {
  return (
    <Container>
      <section id="home">
        <div className="flex flex-col lg:grid lg:grid-cols-9 gap-4 lg:gap-4">
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            className="order-1 lg:order-2 lg:col-span-5 lg:col-start-5 pt-8 lg:pt-20 flex justify-center lg:justify-end items-center">
            <div className="home-img flex justify-center items-center">
              <div className="img-box p-2 md:p-3 lg:p-4">
                <div className="img-item relative overflow-hidden rounded-full">
                  <Image
                    src="/profile.png"
                    alt="profile"
                    width={400}
                    height={400}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            data-aos="fade-up"
            data-aos-duration="700"
            className=" home-info  order-2 lg:order-1 lg:col-span-4 mt-4 lg:mt-20 text-center lg:text-left">
            <h3 className="font-semibold uppercase text-xl sm:text-2xl lg:text-4xl text-gray-400 pt-2 lg:pt-3 pb-3 lg:pb-5">
              Zubayer Mahmud Samin
            </h3>

            <h2 className="text-3xl md:text-4xl text-gray-400 font-bold">
              I&apos;m a <br />
              <span style={{ "--i": 4 }} data-text="Frontend Developer">
                Frontend Developer
              </span>
              <span style={{ "--i": 1 }} data-text="Web Designer">
                Web Designer
              </span>
              <span style={{ "--i": 3 }} data-text="Backend Developer">
                Backend Developer
              </span>
              <span style={{ "--i": 2 }} data-text="Blogger">
                Blogger
              </span>
            </h2>

            <div className="flex justify-center lg:justify-start mt-6 lg:mt-6">
              <SocialLink />
            </div>

            <div
              className="
    flex flex-row flex-wrap 
    gap-3 sm:gap-4 md:gap-5 
    justify-center lg:justify-start 
    pb-10
  ">
              <Button
                href="#contact"
                className="
      px-5 sm:px-6 md:px-8 
      bg-[#FD6F00] text-white 
      hover:bg-[#ff8a33]
      hover:shadow-lg hover:shadow-[#FD6F00]/40
      hover:-translate-y-1
      transition-all duration-300
    ">
                Hire Me
              </Button>

              <Button
                href="https://drive.google.com/file/d/1FOeP9_VgQIvIc3Wdufqno_cfl9sZfoSx/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                title="Download Zubayer Mahmud Samin's CV"
                className="
      px-5 sm:px-6 md:px-8 
      border border-[#FD6F00] 
      text-[#FD6F00] bg-transparent
      hover:bg-[#FD6F00] hover:text-white
      hover:shadow-lg hover:shadow-[#FD6F00]/40
      hover:-translate-y-1
      transition-all duration-300
    ">
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default Banner;
