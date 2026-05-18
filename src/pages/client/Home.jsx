import { Link } from 'react-router-dom'


export default function Home() {

    return (
        <div className='space-y-12'>

            <section
                className='
                    bg-white rounded-3xl
                    p-16 shadow
                    text-center
                '
            >

                <h1
                    className='
                        text-6xl font-bold
                    '
                >
                    Travel Across Ecuador
                </h1>

                <p
                    className='
                        text-zinc-500
                        mt-6 text-xl
                    '
                >
                    Book interprovincial bus tickets online.
                </p>

                <Link
                    to='/trips'
                    className='
                        inline-block mt-8
                        bg-blue-600 text-white
                        px-8 py-4 rounded-2xl
                        text-lg font-medium
                    '
                >
                    Search Trips
                </Link>

            </section>

        </div>
    )
}