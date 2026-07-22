import React, { useState } from 'react';
import { ChevronDown, Clock, BookOpen, Award } from 'lucide-react';

const CourseSections = () => {
  // Course Details Accordion State
  const [openModule, setOpenModule] = useState(0);

  const toggleModule = (index) => {
    setOpenModule(openModule === index ? null : index);
  };

  // 1. Toolkit Logos
  const toolkitLogos = [
    { name: "Python", url: "https://cdn.masaischool.com/masai-website/python_bccaa87660.png" },
    { name: "Pandas", url: "https://cdn.masaischool.com/masai-website/image_4335d201e8_ezgif_com_png_to_webp_converter_6d3be0941b.webp" },
    { name: "Docker", url: "https://cdn.masaischool.com/masai-website/Docker_container_engine_logo_svg_579106e874_ezgif_com_png_to_webp_converter_e93ccb2883.webp" },
    { name: "NumPy", url: "https://admissions-production-upload.s3.amazonaws.com/general/image_176.png-1770040782283-1770040782721.png" },
    { name: "Hugging Face", url: "https://cdn.masaischool.com/masai-website/Hugging_Face_610fc1b70b_ezgif_com_png_to_webp_converter_48cd159454.webp" },
    { name: "OpenAI", url: "https://cdn.masaischool.com/masai-website/Group_1707486643_102d948120_ezgif_com_png_to_webp_converter_fc5af30880.webp" },
    { name: "PyTorch", url: "https://cdn.masaischool.com/general/pytorch_logo_icon_169823.webp-1771610975709-1771610975761.webp" },
    { name: "Scikit-Learn", url: "https://admissions-production-upload.s3.amazonaws.com/general/scikit-learn_1.png-1770121480348-1770121480794.png" },
    { name: "Jupyter", url: "https://cdn.masaischool.com/general/70-701999_jupyter-logo-removebg-preview.webp-1771610975001-1771610975360.webp" },
  ];

  // 2. Modules
  const modules = [
    {
      title: "Module 1: Foundations of AI and Data Science",
      points: [
        "Python programming essentials and professional environment setup.",
        "Version control with Git and software engineering best practices.",
        "Data analysis, cleaning, and wrangling with NumPy and Pandas.",
        "Math for AI: Linear algebra, calculus, probability, and statistics.",
        "End-to-end machine learning pipelines using Scikit-learn.",
        "Practical AI ethics, fairness, and data privacy."
      ]
    },
    {
      title: "Module 2: Core Machine Learning & Engineering",
      points: [
        "Supervised and Unsupervised Learning algorithms in depth.",
        "Feature engineering, model evaluation, and hyperparameter tuning.",
        "Ensemble models: Random Forests, XGBoost, and LightGBM.",
        "Building REST APIs for ML models using FastAPI and Flask."
      ]
    },
    {
      title: "Module 3: Advanced AI: Deep Learning, NLP, and Emerging Trends",
      points: [
        "Neural Networks architecture, Backpropagation, and PyTorch fundamentals.",
        "Computer Vision with Convolutional Neural Networks (CNNs).",
        "Natural Language Processing (NLP), Transformers, and LLMs.",
        "Generative AI, Prompt Engineering, and Deploying Large AI Models."
      ]
    }
  ];

  // 3. Projects
  const projects = [
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDzgbIHnuuFkba8J843S63ysqJA47SeeUOL1JYaI3Tnw&s",
      title: "Product-Image Classifier (CNN)",
      description: "Flipkart's catalog team wants to auto-categorise product images into Apparel, Electronics, and Home. You train a small CNN on a public Indian e-commerce image dataset using free Colab GPU, push validation accuracy past 85%, and produce a confusion-matrix breakdown that names exactly which category pairs the model still fumbles — and why.",
      tags: ["Computer vision", "TensorFlow / PyTorch", "CNN architecture", "Colab GPU", "Confusion-matrix analysis"],
      output: "Trained classifier with documented confusion patterns the catalog team can route to manual review."
    },
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuKdJ1fR6WRW70mKKuhB6xzus4_lpsRREB9XSpmEeqdA&s",
      title: "Customer-Churn Predictor & API",
      description: "Build a churn-prediction model for a D2C customer dataset. Engineer RFM features (recency, frequency, monetary), train a gradient-boosting classifier, deploy as a FastAPI endpoint, and write the model card — including the ethical considerations around retention targeting that any real product team will probe in your interview.",
      tags: ["XGBoost", "RFM feature engineering", "FastAPI deployment", "Model card", "Ethical framing"],
      output: "A deployable churn predictor with a documented model card you can defend to a hiring panel."
    }
  ];

  return (
    <div id="what-will-you-learn" className="bg-white py-6 sm:py-10 px-4 sm:px-6 lg:px-12 font-sans text-gray-800 space-y-8">
      <div className="max-w-[1300px] mx-auto space-y-8">

        {/* ============================================================== */}
        {/* 1. INDEPENDENT SECTION: WHAT WILL YOU LEARN & TOOLKIT          */}
        {/* ============================================================== */}
        <section className=" rounded-3xl p-2 sm:p-6 sm:p-10 lg:p-12 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-18 items-center mb-8">
            <div>
              <h2 className="text-2xl text-center sm:text-4xl font-bold text-gray-900  mb-4">
                What Will You Learn?
              </h2>
              <p className="text-gray-800 text-center text-sm sm:text-[17px] leading-relaxed">
                Begin your AI/ML journey with a beginner-friendly, industry-aligned curriculum from Vishlesan i-Hub, IIT Patna. Covering everything from Python basics to advanced topics like deep learning and generative AI, the program builds real-world skills through hands-on projects and expert-led learning.
              </p>
            </div>

 <div className="flex justify-center lg:justify-end">
  <img 
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcC5B5oyA9SS0Iy7X2rakD6BN8OFIx8NgX_EEWqLWvjA&s=10" 
    alt="Students Learning" 
    className="rounded-2xl w-full max-w-lg lg:max-w-xl h-40 sm:h-80"
  />
</div>
          </div>

          {/* Toolkit Box */}
          <div className="bg-[#F8F8F8] rounded-[20px] p-[24px] md:p-[35px]">
            <h3 className="text-xl text-center font-bold text-gray-900 mb-8">Toolkit</h3>
            <div className="grid grid-cols-3 md:flex md:flex-wrap md:items-center gap-[20px] md:gap-[50px]">
              {toolkitLogos.map((tool, idx) => (
                <img 
                  key={idx} 
                  src={tool.url} 
                  alt={tool.name} 
                  className="h-[40px] md:h-[50px] w-auto object-contain transition-opacity duration-300"
                />
              ))}
            </div>
          </div>
        </section>


        {/* ============================================================== */}
        {/* 2. GRADIENT SECTION: COURSE DETAILS & PROJECTS                 */}
        {/* ============================================================== */}
        <section 
          className="rounded-3xl p-5 sm:p-10 lg:p-10  space-y-12"
          style={{ background: 'linear-gradient(0deg, #DDDFFF 0%, #FFF 94.28%)' }}
        >
          
          {/* --- COURSE DETAILS --- */}
          <div>
            <h2 className="text-[22px] sm:text-3xl font-bold text-gray-800  mb-8">
              Course Details
            </h2>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 sm:mb-10 pb-6">
              <div className="flex items-center gap-4">
                <div className="bg-[#4C43D3] text-white p-3 rounded-full shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 tracking-tight text-sm sm:text-[24px]">Duration</h4>
                  <p className="text-[16px] text-gray-500 font-medium">9 Months</p>
                </div>
              </div>

              <div className="flex items-center gap-4 md:border-l md:border-gray-200 md:pl-6">
                <div className="bg-[#4C43D3] text-white p-3 rounded-full shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 tracking-tight text-sm sm:text-[24px]">Course Mode</h4>
                  <p className="text-[16px] text-gray-500 font-medium">Online</p>
                </div>
              </div>

              <div className="flex items-center gap-4 md:border-l md:border-gray-200 md:pl-6">
                <div className="bg-[#4C43D3] text-white p-3 rounded-full shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 tracking-tight text-sm sm:text-[24px]">Certification</h4>
                  <p className="text-[16px] text-gray-500 font-medium">from Vishlesan i-Hub IIT Patna</p>
                </div>
              </div>
            </div>

            {/* Modules Dropdown */}
            <div className="space-y-4">
              {modules.map((mod, idx) => {
                const isOpen = openModule === idx;

                return (
                  <div 
                    key={idx} 
                    className={`border rounded-xl transition-all duration-200 overflow-hidden ${
                      isOpen ? 'border-[#4C43D3]/20 bg-white/90' : 'border-gray-200 bg-white'
                    }`}
                  >
                    <button
                      onClick={() => toggleModule(idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                    >
                      <span className="font-bold text-[#4b54ce] text-md sm:text-lg">
                        {mod.title}
                      </span>
                      <ChevronDown 
                        className={`w-5 h-5 text-[#3B42A4] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`} 
                      />
                    </button>

                    <div 
                      className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 pt-1 border-t border-gray-100/80">
                          <ul className="space-y-2 mt-2">
                            {mod.points.map((pt, pIdx) => (
                              <li key={pIdx} className="text-sm sm:text-md text-gray-800 leading-relaxed flex items-start gap-2">
                                <span className="text-gray-800 font-bold">•</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>


          {/* --- PROJECTS --- */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800  mb-8">
              Projects
            </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
  {projects.map((proj, idx) => (
    <div 
      key={idx} 
      className="border border-gray-100/90 rounded-2xl p-5 sm:p-6 bg-white shadow-sm flex flex-col justify-between"
    >
      <div>
        {/* Title & Logo Header */}
        <div className="flex items-center gap-3 mb-4">
          
          {/* Logo Card Container */}
          <div className="border border-[#D9D9D9] rounded-[16px] p-[12px] max-h-[85px] min-h-[85px] max-w-[85px] min-w-[85px] flex justify-center items-center">
            <img 
              src={proj.logo} 
              alt={proj.title} 
              className="w-full h-full object-contain"
            />
          </div>

          <h3 className="font-bold text-gray-900 text-md sm:text-xl leading-snug">
            {proj.title}
          </h3>
        </div>

        <p className="text-md text-gray-600 leading-relaxed mb-4">
          {proj.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {proj.tags.map((tag, tIdx) => (
            <span 
              key={tIdx} 
              className="bg-gray-100 text-gray-600 text-[13px] font-medium px-2.5 py-1 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-[#F8F9FB] p-3.5 rounded-xl border border-gray-100">
        <span className="text-[14px] font-extrabold text-gray-700 tracking-wider uppercase block mb-1">
          DECISION OUTPUT
        </span>
        <p className="text-md text-gray-600 leading-relaxed">
          {proj.output}
        </p>
      </div>
    </div>
  ))}
</div>

       
          </div>

        </section>
     <p className="text-[14px] sm:text-[16px] text-gray-500 italic leading-relaxed">
              Please Note :- "Due to the evolving nature of the industry expectations and partner institute feedback, some syllabus aspects may change. Any updates will be communicated during the Inauguration Session(s) or at the start of the relevant module". The project deliverables or case studies for your batch may differ, as per the decision of the Institute or Course Faculty
            </p>
      </div>
    </div>
  );
};

export default CourseSections;