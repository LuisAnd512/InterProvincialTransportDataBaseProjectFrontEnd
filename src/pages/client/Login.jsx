import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import toast from 'react-hot-toast'

import { useAuth } from '../../context/AuthContext'


export default function Login() {

    const navigate = useNavigate()

    const { login } = useAuth()

    const [form, setForm] = useState({
        email: '',
        password: '',
    })


    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            await login(
                form.email,
                form.password
            )

            toast.success('Login successful')

            navigate('/')

        } catch {
            toast.error('Invalid credentials')
        }
    }


    return (
        <div
            className='
                max-w-md mx-auto
                bg-white p-8
                rounded-3xl shadow
            '
        >

            <h1 className='text-3xl font-bold'>
                Login
            </h1>

            <form
                onSubmit={handleSubmit}
                className='space-y-5 mt-8'
            >

                <input
                    type='email'
                    placeholder='Email'
                    value={form.email}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            email: e.target.value,
                        })
                    }
                    className='
                        w-full border
                        p-4 rounded-2xl
                    '
                />

                <input
                    type='password'
                    placeholder='Password'
                    value={form.password}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            password: e.target.value,
                        })
                    }
                    className='
                        w-full border
                        p-4 rounded-2xl
                    '
                />

                <button
                    className='
                        w-full bg-blue-600
                        text-white p-4
                        rounded-2xl
                    '
                >
                    Login
                </button>

            </form>

        </div>
    )
}