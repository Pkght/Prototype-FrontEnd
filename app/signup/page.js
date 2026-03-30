import React from 'react';
import { MdEmail } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import Link from 'next/link';

export default function SignupPage() {
    return (
        <div className="min-h-screen bg-rose-950 flex isolate relative overflow-hidden text-rose-50 font-sans">
            <div className="absolute top-0 left-1/2 -z-10 -translate-x-1/2 blur-3xl xl:-top-6 rounded-full opacity-30" aria-hidden="true">
                <div className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-40"></div>
            </div>

            <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24 relative z-10 w-full lg:w-1/2">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center font-bold text-white shadow-lg shadow-rose-600/30">P</div>
                            <span className="text-xl font-bold tracking-tight text-white">Prototype</span>
                        </div>
                        <h2 className="mt-8 text-3xl font-bold tracking-tight text-white">
                            Create your account
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-rose-200">
                            Already have an account?{' '}
                            <Link href="/login" className="font-semibold text-rose-400 hover:text-rose-300 transition-colors">
                                Login here
                            </Link>
                        </p>
                    </div>

                    <div className="mt-5">
                        <div>
                            <form action="#" method="POST" className="space-y-6">
                                <div className="flex items-center gap-2">
                                    <label htmlFor="name" className="block text-sm font-medium leading-6 text-rose-100">
                                        <FaUser />
                                    </label>
                                    <div className="mt-2 w-full">
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            required
                                            className="block w-full rounded-xl border-0 py-2.5 px-3 bg-white/5 text-white shadow-sm ring-1 ring-inset ring-rose-300/20 focus:ring-2 focus:ring-inset focus:ring-rose-400 sm:text-sm sm:leading-6 placeholder:text-rose-300/50 transition-all outline-none"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <label htmlFor="email" className="block text-sm font-medium leading-6 text-rose-100 text-black">
                                        <MdEmail />
                                    </label>
                                    <div className="mt-2 w-full">
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            required
                                            className="block w-full rounded-xl border-0 py-2.5 px-3 bg-white/5 text-white shadow-sm ring-1 ring-inset ring-rose-300/20 focus:ring-2 focus:ring-inset focus:ring-rose-400 sm:text-sm sm:leading-6 placeholder:text-rose-300/50 transition-all outline-none"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <label htmlFor="password" className="block text-sm font-medium leading-6 text-rose-100">
                                        <FaLock />
                                    </label>
                                    <div className="mt-2 w-full">
                                        <input
                                            id="password"
                                            name="password"
                                            type="password"
                                            autoComplete="new-password"
                                            required
                                            className="block w-full rounded-xl border-0 py-2.5 px-3 bg-white/5 text-white shadow-sm ring-1 ring-inset ring-rose-300/20 focus:ring-2 focus:ring-inset focus:ring-rose-400 sm:text-sm sm:leading-6 placeholder:text-rose-300/50 transition-all outline-none"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <input
                                        id="terms"
                                        name="terms"
                                        type="checkbox"
                                        className="h-4 w-4 rounded border-rose-300/20 bg-white/5 text-rose-600 focus:ring-rose-500 focus:ring-offset-rose-950 transition-colors"
                                    />
                                    <label htmlFor="terms" className="block text-sm leading-6 text-rose-200">
                                        I accept the{' '}
                                        <a href="#" className="font-semibold text-rose-400 hover:text-rose-300">
                                            Terms and Conditions
                                        </a>
                                    </label>
                                </div>

                                <div>
                                    <button
                                        type="submit"
                                        className="flex w-full justify-center rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 px-3 py-3 text-sm font-semibold text-white shadow-md shadow-rose-900/20 hover:from-rose-400 hover:to-rose-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 transition-all"
                                    >
                                        Sign up
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* <div className="mt-10">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                    <div className="w-full border-t border-rose-300/10" />
                                </div>
                                <div className="relative flex justify-center text-sm font-medium leading-6">
                                    <span className="bg-rose-950 px-6 text-rose-300">Or continue with</span>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 text-sm font-semibold text-white ring-1 ring-inset ring-rose-300/20 hover:bg-white/10 focus-visible:ring-transparent transition-all"
                                >
                                    <svg className="h-5 w-5 fill-current text-white" viewBox="0 0 24 24">
                                        <path d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 0 1-5.279-5.28 5.27 5.27 0 0 1 5.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.381-3.615-2.233-5.89-2.233a8.908 8.908 0 0 0-8.934 8.934 8.907 8.907 0 0 0 8.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625z" />
                                    </svg>
                                    Google
                                </button>

                                <button
                                    type="button"
                                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 text-sm font-semibold text-white ring-1 ring-inset ring-rose-300/20 hover:bg-white/10 focus-visible:ring-transparent transition-all"
                                >
                                    <svg className="h-5 w-5 fill-current text-white" viewBox="0 0 24 24">
                                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48A10.001 10.001 0 0 0 22 12c0-5.523-4.477-10-10-10z" />
                                    </svg>
                                    GitHub
                                </button>
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>

            {/* Right Side Image/Graphic */}
            <div className="relative hidden w-0 flex-1 lg:block">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-900 to-rose-950 flex flex-col items-center justify-center p-12 overflow-hidden">
                    {/* Abstract background shapes */}
                    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-rose-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-[pulse_8s_ease-in-out_infinite]"></div>
                    <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-[pulse_10s_ease-in-out_infinite] delay-1000"></div>
                    <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-[pulse_9s_ease-in-out_infinite] delay-700"></div>

                    <div className="relative z-10 w-full max-w-lg bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-12 shadow-2xl">
                        <h3 className="text-3xl font-bold text-white mb-6">Discover Longitudinal Data Collection System for Researchers. </h3>
                        <p className="text-rose-200 text-lg leading-relaxed">
                            A Longitudinal Data Collection System for Researchers. Reaschers are able to easily design a quetionaire/form and schedule it to be sent to participants through tockenized email link for submission..
                        </p>

                        {/* <div className="flex gap-4">
                            <div className="h-12 w-12 rounded-full bg-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-300 font-bold">1</div>
                            <div className="h-12 w-12 rounded-full bg-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-300 font-bold">2</div>
                            <div className="h-12 w-12 rounded-full bg-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-300 font-bold">3</div>
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    );
}