import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {registerEmployee} from '../../actions/employeeActions'
import './index.css'

function EmployeeTypes() {
  const dispatch = useDispatch()
  const currentEmployee = useSelector(state => state.employee.currentEmployee)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    password: '',
    confirmPassword: '',
    agreed: false,
  })
  const [showProfile, setShowProfile] = useState(false)

  const handleChange = e => {
    const {name, value, type, checked} = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match')
      return
    }
    if (!formData.agreed) {
      alert('You must agree to the terms of service')
      return
    }
    dispatch(registerEmployee(formData))
    alert('Registration successful')
    setShowProfile(true)
  }

  return (
    <div className="employee-form-container">
      {!showProfile && (
        <div className="form-header">
          <h1 className="form-title">Employee Registration Form</h1>
          <h2 className="form-subtitle">Sign Up</h2>
        </div>
      )}
      {showProfile && currentEmployee ? (
        <div className="profile-section">
          <div className="profile-details">
            <h2 className="profile-title">Employee Details</h2>
            <p className="profile-text">
              <span className="label">Name:</span> {currentEmployee.name}
            </p>
            <p className="profile-text">
              <span className="label">Email:</span> {currentEmployee.email}
            </p>
            <p className="profile-text">
              <span className="label">Number:</span> {currentEmployee.number}
            </p>
          </div>
        </div>
      ) : (
        <div className="form-content">
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <img
                src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520649/userlogo2_cgisr2.jpg"
                alt="user logo"
                className="input-icon"
              />
              <input
                type="text"
                name="name"
                className="input-field"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <img
                src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520298/email_x6ri7j.jpg"
                alt="email logo"
                className="input-icon"
              />
              <input
                type="email"
                name="email"
                className="input-field"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <img
                src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520650/number2_vrkc6n.png"
                alt="number logo"
                className="input-icon"
              />
              <input
                type="text"
                name="number"
                className="input-field"
                placeholder="Your Number"
                value={formData.number}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <img
                src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520649/password2_tddpzo.webp"
                alt="password logo"
                className="input-icon"
              />
              <input
                type="password"
                name="password"
                className="input-field"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <img
                src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520720/key2_gbzwoo.png"
                alt="repeat password logo"
                className="input-icon"
              />
              <input
                type="password"
                name="confirmPassword"
                className="input-field"
                placeholder="Repeat your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
            <div className="checkbox-group">
              <input
                type="checkbox"
                name="agreed"
                className="checkbox-input"
                checked={formData.agreed}
                onChange={handleChange}
                required
              />
              <label className="checkbox-label">
                I agree all statements in{' '}
                <span className="terms-link" style={{color: 'blue'}}>
                  Terms of service
                </span>
              </label>
            </div>
            <button type="submit" className="register-button button-hover">
              Register
            </button>
          </form>
          <div className="image-container">
            <img
              src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520961/registration_zbumte.jpg"
              alt="registration"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default EmployeeTypes
