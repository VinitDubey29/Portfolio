import React from 'react'
import './theme.css'

const projectList = [
  {
    title: 'Face Mask Detection',
    desc: 'Developed a real-time computer vision model to detect face masks using OpenCV and TensorFlow/Keras. Preprocessed datasets with NumPy and Pandas, and applied data augmentation techniques to improve robustness.',
  },
  {
    title: 'E-Commerce Web Application',
    desc: 'Built a full-stack e-commerce platform with product listings, shopping cart, and secure checkout. Implemented RESTful APIs for product management, authentication, and order tracking, integrated the Razorpay payment gateway, and designed a responsive UI for mobile and desktop.',
  },
  {
    title: 'Smart Helmet for Accident Detection',
    desc: 'Built a predictive safety system using sensors to enhance rider safety through real-time monitoring and accident detection. Applied IoT and machine learning to analyze riding behavior, detect crash events, and monitor rider health, achieving 94.2% accident detection accuracy with rapid alert generation.',
  },
]

const Projects = () => {
  return (
    <div className="page-shell">
      <div className="page-container">
        <p className="section-label">cd ~/projects</p>
        <h2 className="section-title">Projects</h2>

        <div className="card-grid">
          {projectList.map((p) => (
            <div className="card" key={p.title}>
              <p className="card-title"><span className="accent-dot"></span>{p.title}</p>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects
