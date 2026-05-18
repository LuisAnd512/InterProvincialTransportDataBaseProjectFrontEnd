import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import toast from 'react-hot-toast'

import api from '../../api/api'


export default function Register() {

    const navigate = useNavigate()

    const [form, setForm] = useState({
        identification_number: '',
        full_name: '',
        email: '',
        phone: '',
        password: '',
    })


    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            await api.post(
                '/auth/register',
                form
            )

            toast.success('Account created')

            navigate('/login')

        } catch {
            toast.error('Registration failed')
        }
    }


    return (
        <div
            className='
                max-w-xl mx-auto
                bg-white p-8
                rounded-3xl shadow
            '
        >

            <h1 className='text-3xl font-bold'>
                Create Account
            </h1>

            <form
                onSubmit={handleSubmit}
                className='
                    grid grid-cols-1
                    gap-5 mt-8
                '
            >

                {
                    Object.keys(form).map((key) => (

                        <input
                            key={key}
                            type={
                                key === 'password'
                                    ? 'password'
                                    : 'text'
                            }
                            placeholder={key}
                            value={form[key]}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    [key]: e.target.value,
                                })
                            }
                            className='
                                border p-4
                                rounded-2xl
                            '
                        />

                    ))
                }

                <button
                    className='
                        bg-blue-600 text-white
                        p-4 rounded-2xl
                    '
                >
                    Register
                </button>

            </form>

        </div>
    )
}