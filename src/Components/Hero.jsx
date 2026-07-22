import {
  Video,
  Sparkles,
  Rocket,
} from "lucide-react";
import CourseCard from "./coursecard";
import RegisterForm from "./RegistrationForm";

// import instituteImg from "../assets/institute.jpg";
// import avatar1 from "../assets/avatar1.jpg";
// import avatar2 from "../assets/avatar2.jpg";
// import avatar3 from "../assets/avatar3.jpg";
// import avatar4 from "../assets/avatar4.jpg";
let avatar1 = "https://cdn.masaischool.com/masai-website/Rectangle_e6d5d98812.png"
let avatar2 = "https://cdn.masaischool.com/masai-website/Rectangle_1_ba279e8862.png"
let avatar3 = "https://cdn.masaischool.com/masai-website/Rectangle_3_e3d0924dbb.png"
let avatar4 = "https://cdn.masaischool.com/masai-website/Rectangle_2_5e8dbcebe2.png"

const Hero = () => {
  return (
   <section
   className="lg:h-screen"
  style={{
    background:
      "radial-gradient(163.8% 172.97% at 50% 32.69%, #FFFFFF 0%, #DDDFFF 100%)",
  }}
>
      <div className="mx-auto max-w-[1340px] px-5 pb-10 sm:pb-0 py-8 lg:px-14 lg:py-12">

        {/* Tablet/Mobile Institute Image */}


        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1fr_520px] lg:gap-16">

          {/* LEFT */}

          <div>

            {/* Admission */}

            <div className="hidden mb-2 lg:inline-flex w-fit rounded-full bg-[#ffdf86db] px-5 py-2 text-[17px] font-semibold text-[#1B1B1B]">
              Batch 4 - Admissions Open
            </div>

            <h1 className="text-[24px] leading-[34px] font-[700]  text-center md:text-left md:leading-[130%] md:text-[34px] lg:text-[44px] text-gray-800" >
              Certification in Artificial Intelligence and Machine Learning
            </h1>

            {/* Features */}

            <div className="mt-8 sm:mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <Video
                  size={22}
                  className="text-[#4048C8]"
                />

                <p className="text-[17px] font-medium text-[#252525]">
                  Learn from IIT faculty and industry mentors
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Sparkles
                  size={22}
                  className="text-[#4048C8]"
                />

                <p className="text-[17px] font-medium text-[#252525]">
                  12+ industry tools like Python, Numpy, Pandas,
                  Jupyter
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Rocket
                  size={22}
                  className="text-[#4048C8]"
                />

                <p className="text-[17px] font-medium text-[#252525]">
                  Multiple Hands-On Practice projects,
                  1 Capstone Project
                </p>
              </div>
            </div>
           <CourseCard mobile />

            {/* Students */}

  <div className="mt-10  flex items-center gap-3 sm:gap-5">
  {/* Avatars */}
  <div className="flex shrink-0">
    {[avatar1, avatar2, avatar3, avatar4].map((img, index) => (
      <img
        key={index}
        src={img}
        alt=""
        className="
          h-10 w-10
          sm:h-10 sm:w-10
          md:h-12 md:w-12
          lg:h-14 lg:w-14
          rounded-full
          border-2 sm:border-[3px] border-white
          object-cover
          -ml-3 sm:-ml-6
          first:ml-0
        "
      />
    ))}
  </div>

  {/* Text */}
  <p className="flex-1 text-[16px] leading-5 font-[500] text-[#222]  md:text-[17px] lg:text-[18px]">
    <span className="font-bold">3.4K+</span> students have already registered
  </p>
</div>
        <div className="mt-8 block lg:hidden">
          <img
            src="https://cdn.masaischool.com/general/IIT_Roorkee_Campus_2__1_.webp-1770340356812-1770340357142.webp"
            alt=""
            className="h-auto w-full rounded-[20px] sm:rounded-[28px] object-cover"
          />
        </div>

          </div>

          {/* RIGHT */}

          <div >

            <div id="registration-form" className="rounded-[25px] sm:rounded-[34px] border border-[#E8E8E8] bg-white p-5 sm:p-7 shadow-sm">

              <h2 className="mb-8 text-[17.5px] font-bold leading-<h5 font-[700] text-[16px] md:text-[18px] leading-[24px] text-center md:text-left !text-[#0A0103] mb-[15px]">
                Enter the following details to continue
              </h2>

              {/* <form className="space-y-5">

                <div>
                  <label className="mb-2 block text-[16px] text-[#232323] font-medium">
                    Full Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="h-[48px] w-full rounded-lg border border-[#D9D9D9] px-4 text-[17.5px] outline-none focus:border-[#4048C8]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[16px] text-[#232323] font-medium">
                    Email address <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="h-[48px] w-full rounded-lg border border-[#D9D9D9] px-4 text-[17.5px] outline-none focus:border-[#4048C8]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[16px] text-[#232323] font-medium">
                    Phone Number <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your phone number"
                    className="h-[48px] w-full rounded-lg border border-[#D9D9D9] px-4 text-[17.5px] outline-none focus:border-[#4048C8]"
                  />
                </div>

                <div>

                  <label className="mb-3 block text-[16px] text-[#232323] font-medium">
                    What describes you best{" "}
                    <span className="text-red-500">*</span>
                  </label>

        <div className="space-y-3">

  <label className="flex cursor-pointer items-center gap-4">
    <input
      type="radio"
      name="role"
      value="student"
      className="peer sr-only"
    />

    <span
      className="
        relative
        h-5 w-5
        rounded-full
        border-2
        border-[#BDBDBD]
        transition-all
        peer-checked:border-[#ED0331]
        peer-checked:bg-white
        peer-checked:after:absolute
        peer-checked:after:left-1/2
        peer-checked:after:top-1/2
        peer-checked:after:h-2.5
        peer-checked:after:w-2.5
        peer-checked:after:-translate-x-1/2
        peer-checked:after:-translate-y-1/2
        peer-checked:after:rounded-full
        peer-checked:after:bg-[#ED0331]
      "
    />

    <span className="text-[18px] text-[#232323]">
      Student
    </span>
  </label>

 
  <label className="flex cursor-pointer items-center gap-4">
    <input
      type="radio"
      name="role"
      value="working-professional"
      className="peer sr-only"
    />

    <span
      className="
        relative
        h-5 w-5
        rounded-full
        border-2
        border-[#BDBDBD]
        transition-all
        peer-checked:border-[#ED0331]
        peer-checked:bg-white
        peer-checked:after:absolute
        peer-checked:after:left-1/2
        peer-checked:after:top-1/2
        peer-checked:after:h-2.5
        peer-checked:after:w-2.5
        peer-checked:after:-translate-x-1/2
        peer-checked:after:-translate-y-1/2
        peer-checked:after:rounded-full
        peer-checked:after:bg-[#ED0331]
      "
    />

    <span className="text-[18px] text-[#232323]">
      Working Professional
    </span>
  </label>
</div>

                </div>

                <button type="submit" class="undefined w-full md:mt-[10px] bg-[#fe456abc] text-[#FFFFFF] font-[600] text-[18px] sm:text-[20px] leading-[26px] h-[44px] sm:h-[54px] rounded-[8px] py-[12px] px-[20px] font-sans uppercase cursor-pointer hover:bg-[#ffa9b0] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  SIGN UP
                </button>

              </form> */}
              <RegisterForm />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;