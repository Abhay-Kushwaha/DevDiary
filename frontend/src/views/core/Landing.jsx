// src/components/Landing.js
import React from 'react';
import Header from '../partials/Header';
import Footer from '../partials/Footer';
import { useAuthStore } from "../../store/auth";
import { ArrowRight, Edit3, Globe, Search, Users } from 'lucide-react';

// Feature data remains the same
const features = [
    {
        icon: <Edit3 size={40} className="text-primary" />,
        title: 'Intuitive Editor',
        description: 'Write and format your articles with a clean, block-based editor that lets you focus on your content.',
    },
    {
        icon: <Users size={40} className="text-primary" />,
        title: 'Engage Your Audience',
        description: 'Connect with readers through comments, likes, and shares. Build a community around your knowledge.',
    },
    {
        icon: <Search size={40} className="text-primary" />,
        title: 'Powerful Discovery',
        description: 'Explore a universe of articles. Our powerful search and tagging system helps you find the content that matters.',
    },
    {
        icon: <Globe size={40} className="text-primary" />,
        title: 'Publish with Ease',
        description: 'Go from draft to published in seconds. Share your voice with the world on your own custom space.',
    }
];

const Landing = () => {
    const { isLoggedIn, user: getUser } = useAuthStore();
    
    return (
        <div className="d-flex flex-column min-vh-100">
            <Header />

            <main className="flex-grow-1">
                {/* Hero Section */}
                <section className="py-5 text-center">
                    <div className="container">
                        <div className="row py-lg-5">
                            <div className="col-lg-8 col-md-10 mx-auto">
                                <h1 className="display-4 fw-bold">
                                    Unlock Your Voice. <br />
                                    <span className="text-primary">
                                        Share Your Story.
                                    </span>
                                </h1>
                                <p className="lead text-muted my-4">
                                    DevDiary is the ultimate platform for developers, creators, and thinkers to publish their ideas, share knowledge, and build a dedicated audience.
                                </p>
                                {
                                    isLoggedIn() ?
                                        <a
                                            href="/main"
                                            className="btn btn-primary btn-lg fw-bold px-5 py-3"
                                        >
                                            Go to Your Page
                                        </a>
                                        :
                                        <a
                                            href="/register"
                                            className="btn btn-primary btn-lg px-4 d-inline-flex align-items-center"
                                        >
                                            Start Writing for Free
                                            <ArrowRight className="ms-2" />
                                        </a>
                                }
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="bg-light py-5">
                    <div className="container">
                        <div className="text-center mb-5">
                            <h2 className="fw-bold">Everything You Need to Succeed</h2>
                            <p className="text-muted">Powerful features to help you write, publish, and grow.</p>
                        </div>
                        <div className="row g-4">
                            {features.map((feature, index) => (
                                <div key={index} className="col-lg-3 col-md-6">
                                    <div className="card h-100 text-center shadow-sm p-3">
                                        <div className="card-body">
                                            {feature.icon}
                                            <h3 className="fs-4 fw-bold my-3">{feature.title}</h3>
                                            <p className="text-muted">{feature.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Process Section ("How it Works") */}
                <section id="process" className="py-5">
                    <div className="container">
                        <div className="text-center mb-5">
                            <h2 className="fw-bold">Get Started in Minutes</h2>
                            <p className="text-muted">Publishing your first article is just a few steps away.</p>
                        </div>
                        <div className="row text-center">
                            {/* Step 1 */}
                            <div className="col-md-4">
                                <h3 className="display-1 fw-bold text-primary-emphasis opacity-25">01</h3>
                                <h4 className="fs-4 fw-bold my-3">Create Your Account</h4>
                                <p className="text-muted">Sign up with your email in less than 60 seconds. It's completely free.</p>
                            </div>
                            {/* Step 2 */}
                            <div className="col-md-4">
                                <h3 className="display-1 fw-bold text-primary-emphasis opacity-25">02</h3>
                                <h4 className="fs-4 fw-bold my-3">Write Your First Article</h4>
                                <p className="text-muted">Use our intuitive editor to draft your masterpiece and bring your ideas to life.</p>
                            </div>
                            {/* Step 3 */}
                            <div className="col-md-4">
                                <h3 className="display-1 fw-bold text-primary-emphasis opacity-25">03</h3>
                                <h4 className="fs-4 fw-bold my-3">Publish and Share</h4>
                                <p className="text-muted">Hit publish and share your story with the world. Start building your audience today.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Final CTA Section */}
                <section className="bg-primary text-white">
                    <div className="container text-center py-5">
                        <h2 className="fw-bold">Ready to Share Your Knowledge?</h2>
                        <p className="lead my-4">
                            Join a growing community of creators and developers on DevDiary.
                        </p>
                        {
                            isLoggedIn() ?
                            <a
                                href="/main"
                                className="btn btn-light btn-lg fw-bold text-primary px-5 py-3"
                            >
                                Go to Your Page
                            </a>
                            :
                            <a
                                href="/register"
                                className="btn btn-light btn-lg fw-bold text-primary px-5 py-3"
                            >
                                Sign Up Now
                            </a>
                        }
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
};

export default Landing;