import React, { useState, useRef, useEffect } from 'react';
import { Download, Sun, Moon, Plus, Trash2, LayoutTemplate, AlertCircle } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import DigitalHeroes from './components/shared/DigitalHeroes';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState('modern');
  const [errors, setErrors] = useState({});
  const resumeRef = useRef(null);

  const [data, setData] = useState({
    personal: { 
      fullName: 'Siddharth Chauhan', 
      email: 'Sid.chauhan992@gmail.com', 
      phone: '', 
      address: 'Galgotias University, Greater Noida' 
    },
    skills: 'Python, Artificial Intelligence, Machine Learning, UI/UX, React',
    education: [{ id: Date.now(), institution: 'Galgotias University', degree: 'BCA Hons with Research (AIML)', year: '2023 - 2027' }],
    experience: [{ id: Date.now()+1, company: 'Tech Innovations', role: 'AI Intern', duration: '2025 - Present', desc: 'Worked on computer vision algorithms.' }],
    projects: [{ id: Date.now()+2, title: 'Hybrid AI Architecture', tech: 'Python, TensorFlow', desc: 'Developed a scalable hybrid AI model for efficient data processing.' }]
  });

  useEffect(() => {
    if (isDarkMode) document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  }, [isDarkMode]);

  const handlePersonal = (e) => {
    const { name, value } = e.target;
    let newValue = value;
    let newErrors = { ...errors };

    if (name === 'fullName') {
      newValue = value.replace(/[^a-zA-Z\s]/g, '');
      if (newValue.length < 3 && newValue.length > 0) newErrors.fullName = "Name must be at least 3 characters";
      else delete newErrors.fullName;
    }

    if (name === 'phone') {
      newValue = value.replace(/[^\d\s\+\-]/g, '');
      if (newValue.replace(/[^\d]/g, '').length < 10 && newValue.length > 0) newErrors.phone = "Invalid phone number (min 10 digits)";
      else delete newErrors.phone;
    }

    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (newValue.length > 0 && !emailRegex.test(newValue)) newErrors.email = "Please enter a valid email address";
      else delete newErrors.email;
    }

    setData({ ...data, personal: { ...data.personal, [name]: newValue } });
    setErrors(newErrors);
  };

  const addField = (field) => setData({ ...data, [field]: [...data[field], { id: Date.now(), title: '', company: '', institution: '', role: '', degree: '', duration: '', year: '', desc: '', tech: '' }] });
  
  const updateField = (field, id, key, value) => {
    const updated = data[field].map(item => item.id === id ? { ...item, [key]: value } : item);
    setData({ ...data, [field]: updated });
  };

  const removeField = (field, id) => setData({ ...data, [field]: data[field].filter(item => item.id !== id) });

  const downloadPDF = async () => {
    let finalErrors = { ...errors };
    if (!data.personal.fullName) finalErrors.fullName = "Name is required";
    if (!data.personal.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.personal.email)) finalErrors.email = "Valid email is required";
    if (!data.personal.phone || data.personal.phone.replace(/[^\d]/g, '').length < 10) finalErrors.phone = "Valid phone is required";
    
    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      return; 
    }

    const element = resumeRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('Premium_Resume.pdf');
  };

  return (
    <div className="app-container">
      <div className="left-panel">
        <header style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Builder Pro</h1>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="btn btn-outline" style={{ padding: '0.5rem' }}>
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        <div className="scrollable-content">
          {Object.keys(errors).length > 0 && (
            <div style={{ background: '#fee2e2', color: '#ef4444', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
              <AlertCircle size={18} />
              <div>Please fix the errors in red before downloading your resume.</div>
            </div>
          )}

          <div className="card">
            <h2 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Personal Details</h2>
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" name="fullName" value={data.personal.fullName} onChange={handlePersonal} className={`input-field ${errors.fullName ? 'error-border' : ''}`} placeholder="Alphabets only" />
              {errors.fullName && <span style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: '4px', display: 'block' }}>{errors.fullName}</span>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={data.personal.email} onChange={handlePersonal} className={`input-field ${errors.email ? 'error-border' : ''}`} placeholder="name@domain.com" />
                {errors.email && <span style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: '4px', display: 'block' }}>{errors.email}</span>}
              </div>
              <div className="form-group">
                <label>Phone *</label>
                <input type="text" name="phone" value={data.personal.phone} onChange={handlePersonal} className={`input-field ${errors.phone ? 'error-border' : ''}`} placeholder="Numbers only" />
                {errors.phone && <span style={{ color: 'var(--danger)', fontSize: '0.75rem', marginTop: '4px', display: 'block' }}>{errors.phone}</span>}
              </div>
            </div>
            <div className="form-group">
              <label>Address</label>
              <input type="text" name="address" value={data.personal.address} onChange={handlePersonal} className="input-field" />
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.2rem' }}>Education</h2>
              <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => addField('education')}><Plus size={14}/> Add</button>
            </div>
            {data.education.map((edu) => (
              <div key={edu.id} style={{ paddingBottom: '1rem', marginBottom: '1rem', borderBottom: '1px dashed var(--border-color)' }}>
                <input type="text" placeholder="Institution" value={edu.institution} onChange={(e) => updateField('education', edu.id, 'institution', e.target.value)} className="input-field" style={{ marginBottom: '0.5rem' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.5rem' }}>
                  <input type="text" placeholder="Degree" value={edu.degree} onChange={(e) => updateField('education', edu.id, 'degree', e.target.value)} className="input-field" />
                  <input type="text" placeholder="Year" value={edu.year} onChange={(e) => updateField('education', edu.id, 'year', e.target.value)} className="input-field" />
                </div>
                <button onClick={() => removeField('education', edu.id)} className="btn btn-danger" style={{ marginTop: '0.5rem' }}><Trash2 size={14} /> Remove</button>
              </div>
            ))}
          </div>

           <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.2rem' }}>Projects</h2>
              <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => addField('projects')}><Plus size={14}/> Add</button>
            </div>
            {data.projects.map((proj) => (
              <div key={proj.id} style={{ paddingBottom: '1rem', marginBottom: '1rem', borderBottom: '1px dashed var(--border-color)' }}>
                <input type="text" placeholder="Project Title" value={proj.title} onChange={(e) => updateField('projects', proj.id, 'title', e.target.value)} className="input-field" style={{ marginBottom: '0.5rem' }} />
                <input type="text" placeholder="Technologies Used" value={proj.tech} onChange={(e) => updateField('projects', proj.id, 'tech', e.target.value)} className="input-field" style={{ marginBottom: '0.5rem' }} />
                <textarea placeholder="Description" value={proj.desc} onChange={(e) => updateField('projects', proj.id, 'desc', e.target.value)} className="input-field" rows="2" />
                <button onClick={() => removeField('projects', proj.id)} className="btn btn-danger" style={{ marginTop: '0.5rem' }}><Trash2 size={14} /> Remove</button>
              </div>
            ))}
          </div>

          <div className="card">
            <h2 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Skills</h2>
            <textarea name="skills" value={data.skills} onChange={(e) => setData({...data, skills: e.target.value})} className="input-field" rows="3" placeholder="Comma separated skills..." />
          </div>

          <DigitalHeroes />
        </div>
      </div>

      <div className="right-panel">
        <div style={{ width: '100%', maxWidth: '800px', display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', background: 'var(--panel-bg)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className={`btn ${activeTemplate === 'modern' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTemplate('modern')}><LayoutTemplate size={16}/> Modern</button>
            <button className={`btn ${activeTemplate === 'clean' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTemplate('clean')}><LayoutTemplate size={16}/> Clean</button>
          </div>
          <button className="btn btn-primary" onClick={downloadPDF} disabled={Object.keys(errors).length > 0} style={{ opacity: Object.keys(errors).length > 0 ? 0.6 : 1, cursor: Object.keys(errors).length > 0 ? 'not-allowed' : 'pointer' }}>
            <Download size={18} /> Download PDF
          </button>
        </div>

        <div className="resume-paper" ref={resumeRef}>
          {activeTemplate === 'modern' ? (
            <div>
              <div style={{ borderBottom: '3px solid #4f46e5', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '2.8rem', color: '#111827', margin: 0, letterSpacing: '-0.02em' }}>{data.personal.fullName || 'Your Name'}</h1>
                <p style={{ color: '#6b7280', fontSize: '1rem', marginTop: '0.5rem' }}>
                  {data.personal.email} | {data.personal.phone} | {data.personal.address}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', color: '#4f46e5', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Experience</h3>
                  {data.experience.map(exp => (
                    <div key={exp.id} style={{ marginBottom: '1rem' }}>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{exp.role}</h4>
                      <p style={{ fontWeight: '500', color: '#374151' }}>{exp.company} | <span style={{ color: '#6b7280', fontSize: '0.9rem' }}>{exp.duration}</span></p>
                      <p style={{ fontSize: '0.95rem', marginTop: '0.3rem', color: '#4b5563' }}>{exp.desc}</p>
                    </div>
                  ))}

                  <h3 style={{ fontSize: '1.2rem', color: '#4f46e5', marginBottom: '1rem', marginTop: '2rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Projects</h3>
                  {data.projects.map(proj => (
                    <div key={proj.id} style={{ marginBottom: '1rem' }}>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{proj.title} <span style={{ fontSize: '0.8rem', background: '#e0e7ff', color: '#4f46e5', padding: '0.2rem 0.5rem', borderRadius: '4px', marginLeft: '0.5rem' }}>{proj.tech}</span></h4>
                      <p style={{ fontSize: '0.95rem', marginTop: '0.3rem', color: '#4b5563' }}>{proj.desc}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 style={{ fontSize: '1.2rem', color: '#4f46e5', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Education</h3>
                  {data.education.map(edu => (
                    <div key={edu.id} style={{ marginBottom: '1rem' }}>
                      <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>{edu.degree}</h4>
                      <p style={{ fontSize: '0.9rem', color: '#374151' }}>{edu.institution}</p>
                      <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>{edu.year}</p>
                    </div>
                  ))}

                  <h3 style={{ fontSize: '1.2rem', color: '#4f46e5', marginBottom: '1rem', marginTop: '2rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Skills</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {data.skills.split(',').map((skill, i) => skill.trim() && (
                      <span key={i} style={{ background: '#f3f4f6', padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.9rem', color: '#374151' }}>{skill.trim()}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
             <div style={{ fontFamily: 'Georgia, serif' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <h1 style={{ fontSize: '2.5rem', borderBottom: '1px solid black', display: 'inline-block', paddingBottom: '0.5rem' }}>{data.personal.fullName || 'Your Name'}</h1>
                  <p style={{ marginTop: '0.5rem', fontStyle: 'italic' }}>{data.personal.email} • {data.personal.phone} • {data.personal.address}</p>
                </div>
                
                <h3 style={{ borderBottom: '1px solid #ccc', textTransform: 'uppercase', paddingBottom: '0.3rem', marginBottom: '1rem' }}>Education</h3>
                {data.education.map(edu => (
                  <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <div><strong>{edu.institution}</strong>, {edu.degree}</div>
                    <div>{edu.year}</div>
                  </div>
                ))}
                
                <h3 style={{ borderBottom: '1px solid #ccc', textTransform: 'uppercase', paddingBottom: '0.3rem', marginTop: '1.5rem', marginBottom: '1rem' }}>Projects & Experience</h3>
                {data.projects.map(proj => (
                  <div key={proj.id} style={{ marginBottom: '1rem' }}>
                    <strong>{proj.title}</strong> - <em>{proj.tech}</em>
                    <p style={{ margin: 0, fontSize: '0.95rem' }}>{proj.desc}</p>
                  </div>
                ))}

                <h3 style={{ borderBottom: '1px solid #ccc', textTransform: 'uppercase', paddingBottom: '0.3rem', marginTop: '1.5rem', marginBottom: '1rem' }}>Technical Skills</h3>
                <p>{data.skills}</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}