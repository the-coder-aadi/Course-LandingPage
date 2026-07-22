const courseDetails = [
  {
    title: "Batch Starts",
    value: "01 Aug 2026",
  },
  {
    title: "Course Duration",
    value: "9 months",
  },
  {
    title: "Time Commitment",
    value: "10 Hours/week",
  },
  {
    title: "Eligibility",
    value: "12th Pass and Above",
  },
  {
    title: "Learning Mode",
    value: "Online",
  },
];

const CourseCard = ({ mobile = false }) => {
  if (mobile) {
    return (
      <section className="mt-8 lg:hidden">
           <div className="rounded-[26px] border border-[#E8E8E8] bg-white p-6 shadow-sm">
          <div className="grid grid-cols-2 gap-y-8 gap-x-6 ">
            {courseDetails.map((item, index) => (
              <div key={index}>
                <p className="text-[14.5px] sm:text-[15px] font-bold text-[#2d2d2de3]">
                  {item.title}
                </p>

                <h3 className="mt-1 text-[16px] sm:text-[20px] font-bold text-[#3337b4]">
                  {item.value}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
  
         <section className="hidden lg:block">
        <div className="mx-auto max-w-[1440px] px-10">
          <div className="-mt-14 rounded-[15px]   bg-white shadow-lg">
            <div className="flex items-center justify-between px-10 py-4">
              {courseDetails.map((item, index) => (
                <div
                  key={index}
                  className={`flex-1 ${
                    index !== courseDetails.length - 1
                      ? "border-r border-[#E5E5E5]"
                      : ""
                  }`}
                >
                  <div className="px-6">
                    <p className="text-[16px] font-medium text-[#2d2d2de3]">
                      {item.title}
                    </p>

                    <h3 className="mt-2 text-[18px] font-bold text-[#3337b4]">
                      {item.value}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    
  );
};

export default CourseCard;