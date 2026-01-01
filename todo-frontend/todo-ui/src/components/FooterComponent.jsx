import React from 'react'

const FooterComponent = () => {
  return (
    <div>
        <footer className='footer mt-auto py-3 bg-light border-top'>
            <div className='container text-center'>
                <span className='text-muted'>
                    Created by <strong>Jeremiah</strong> | 
                    <a href="mailto:jeremiahjelski@gmail.com" className="ms-2 text-decoration-none">
                       Contact me | 
                    </a>
                    <a href="https://www.github.com/jeremiahjelski" className="ms-2 text-decoration-none">
                       Github | 
                    </a>
                    <a href="https://www.linkedin.com/in/jeremias-jelski56" className="ms-2 text-decoration-none">
                       LinkedIn
                    </a>
                </span>
            </div>
        </footer>
    </div>
  )
}

export default FooterComponent