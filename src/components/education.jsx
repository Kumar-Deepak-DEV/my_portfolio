import React from 'react'

const Education = () => {
    return (
        <div id="Education" style={{ padding: '50px', textAlign: 'left', maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '48px', marginBottom: '30px', fontWeight: 'bold' }}>Education</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                <div style={{
                    padding: '20px',
                    borderRadius: '15px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'all 0.3s ease'
                }}>
                    <h3 style={{ fontSize: '24px', marginBottom: '5px', color: '#fff' }}>Bachelor of Engineering in Computer Engineering</h3>
                    <p style={{ fontSize: '18px', color: '#aaa', margin: 0 }}>Swaminarayan University</p>
                    <p style={{ fontSize: '16px', color: '#888', marginTop: '5px' }}>2025 - 2029 | Currently in 2nd Semester</p>
                </div>

                <div style={{
                    padding: '20px',
                    borderRadius: '15px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'all 0.3s ease'
                }}>
                    <h3 style={{ fontSize: '24px', marginBottom: '5px', color: '#fff' }}>Full Stack Web Development</h3>
                    <p style={{ fontSize: '18px', color: '#aaa', margin: 0 }}>CodingGita</p>
                    <p style={{ fontSize: '16px', color: '#888', marginTop: '5px' }}>2025 - Present</p>
                </div>

            </div>
        </div>
    )
}

export default Education
