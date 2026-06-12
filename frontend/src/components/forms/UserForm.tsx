import { useState, useEffect } from 'react'
import type { Employee, UserFormProps } from '../../types/user.types'
import { validateDepartment, validateEmail, validateName, validatePhone } from '../../utils/validation'

const SKILLS = ['React', 'TypeScript', 'Node', 'Python', 'Design']

const inputClass ="w-full h-[45px] px-3 bg-[var(--bg)] border border-[#3a5035] rounded-md text-[#e8f0e0] text-[15px] font-sans outline-none";
const labelClass = "block text-[15px] text-[#7a9970] mb-[5px] font-sans uppercase tracking-[0.07em] ";

const UserForm = ({ onAdd , onUpdate, editingEmployee}: UserFormProps) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [department, setDepartment] = useState('')
  const [skills, setSkills] = useState<string[]>([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const toggleSkill = (skill: string) => {
    if (skills.includes(skill)) {setSkills(skills.filter(s => s !== skill))} 
    else   setSkills([...skills, skill])
   
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!name || !email || !phone || !department) {
      setError('All fields are required.')
      return
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!validatePhone(phone)) {
      setError('Phone number must be exactly 10 digits.')
      return
    }
    if (!validateName(name)) {
      setError('Give Valid Name and it should not have minimum of two characters.')
      return
    }
    if (!validateDepartment(department)) {
      setError('Department is required.')
      return
    }

    
const employeeData: Employee = {
  ...(editingEmployee?.Eid && { Eid: editingEmployee.Eid }),
  name,
  email,
  phone,
  department,
  skills,
};

if (editingEmployee) 
onUpdate(employeeData);  
else   onAdd(employeeData); 


    setName(''); 
    setEmail(''); 
    setPhone(''); 
    setDepartment(''); 
    setSkills([])
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

useEffect(() => {
  if (editingEmployee) {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setName(editingEmployee.name ?? '');
    setEmail(editingEmployee.email ?? '');
    setPhone(editingEmployee.phone ?? '');
    setDepartment(editingEmployee.department ?? '');
    setSkills(editingEmployee.skills ?? []);
  }
}, [editingEmployee]);


  return (
    <div style={{background: '#232f20',border: '1px solid #3a5035',borderRadius: '10px',padding: '24px',}}>
    <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '18px', color: 'var(--text)', marginBottom: '20px' }}>
    {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
    </h2>

      {error && 
      (<div style={{background: 'rgba(200,80,80,0.12)', border: '1px solid rgba(200,80,80,0.3)',color: '#e88080', borderRadius: '6px', padding: '10px 14px',fontSize: '15px', fontFamily: 'Arial, sans-serif', marginBottom: '16px',}}>
      {error}
      </div> )}

      {success && 
      (<div style={{background: 'rgba(168,217,108,0.12)', border: '1px solid #3a5035',color: '#a8d96c', borderRadius: '6px', padding: '10px 14px',fontSize: '15px', fontFamily: 'Arial, sans-serif', marginBottom: '16px',}}>
      {!editingEmployee ? 'Employee updated successfully!': 'Employee added successfully!'}
      </div> )}

      <form onSubmit={handleSubmit}>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div>
            <label className={labelClass}>Name</label>

            <input style={{ paddingLeft: "15px" }} className={inputClass} type="text" placeholder="Name"

              value={name} onChange={e => setName(e.target.value)}

              // onFocus={e => (e.target as HTMLElement).style.borderColor = '#a8d96c'}
              // onBlur={e => (e.target as HTMLElement).style.borderColor = '#3a5035'}
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>

            <input style={{ paddingLeft: "15px" }}
            className={inputClass} type="email" placeholder="email@example.com"
              value={email} onChange={e => setEmail(e.target.value)}
              
            />
          </div>
          <div>
            <label className={labelClass}>Phone (10 digits)</label>
            <input style={{ paddingLeft: "15px" }}
            className={inputClass} type="text" placeholder="9876543210"
              value={phone} onChange={e => setPhone(e.target.value)}

            />
          </div>

           <div>
            <label className={labelClass}>Company</label>

            <input style={{ paddingLeft: "15px" }}
            className={inputClass} type="text" placeholder="Company Name"
              value={department} onChange={e => setDepartment(e.target.value)}
            />
          </div>


          
        </div>

        <div style={{ marginBottom: '20px' }}>

          <label className={labelClass}> Skills </label>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SKILLS.map(skill => (
              <button key={skill} type="button" onClick={() => toggleSkill(skill)}
                style={{
                  padding: '5px 14px', borderRadius: '20px', fontSize: '15px',
                  fontFamily: 'Arial, sans-serif', cursor: 'pointer', transition: 'all 0.15s',
                  background: skills.includes(skill) ? '#a8d96c' : 'var(--bg)',
                  color: skills.includes(skill) ? 'var(--bg)' : '#7a9970',
                  border: `1px solid ${skills.includes(skill) ? '#a8d96c' : '#3a5035'}`,
                  fontWeight: skills.includes(skill) ? 700 : 400,
                }}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

<button type="submit" 
className="w-[135px] h-[45px]  bg-[#a8d96c] text-[black] rounded-[6px] py-[10px] px-[24px] text-[16px] font-bold font-sans cursor-pointer border-0  hover:scale-105 transition-all duration-300 ease-in-out">
{editingEmployee ? 'Update Employee' : 'Add Employee'}
            </button>
      </form>
    </div>
  )
}

export default UserForm
