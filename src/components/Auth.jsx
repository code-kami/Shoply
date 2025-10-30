// src/components/Auth.jsx
import React, { useState, useEffect } from 'react'
import SignIn from './SignIn'
import Signup from './Signup'

const Auth = () => {
    const [isSignIn, setIsSignIn] = useState(true)
    const [success, setSuccess] = useState(false)
    const [successMessage, setSuccessMessage] = useState("")

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }, [])

    const handleSuccess = (message) => {
        setSuccessMessage(message)
        setSuccess(true)
        setTimeout(() => {
            setSuccess(false)
            setSuccessMessage("")
        }, 3000)
    }

    const toggleMode = () => {
        setIsSignIn(!isSignIn)
        setSuccess(false)
        setSuccessMessage("")
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {success && (
                    <div className="max-w-md mx-auto mb-8 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center justify-center">
                            <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <p className="text-green-700 font-medium">{successMessage}</p>
                        </div>
                    </div>
                )}

                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Welcome to Shoply
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        {isSignIn ? 'Sign in to your account' : 'Join our community today'}
                    </p>
                </div>

                {isSignIn ? (
                    <SignIn 
                        onToggleMode={toggleMode} 
                        onSuccess={() => handleSuccess("Successfully signed in!")} 
                    />
                ) : (
                    <Signup 
                        onToggleMode={toggleMode} 
                        onSuccess={() => handleSuccess("Account created successfully!")} 
                    />
                )}
            </div>
        </div>
    )
}

export default Auth