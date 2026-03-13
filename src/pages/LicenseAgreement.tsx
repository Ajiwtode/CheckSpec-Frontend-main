import Navigation from "@/features/landing/Navigation";
import { Link } from "react-router-dom";

const LicenseAgreement = () => {
    return (
        <>
            {/* Navbar */}
            <Navigation />


            {/* Hero Header */}
            <header className="mt-5  text-white pt-4 pb-3 text-center" id="branded-Header">
                <div className="container">
                    <h1 className="fw-bold display-6 display-md-5 display-lg-4">End User License Agreement</h1>
                </div>
            </header>

            <main className="py-4 bg-light">
                <div className="container">

                    {/* Breadcrumb */}
                    <nav aria-label="breadcrumb" className="mb-4">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link className="text-decoration-none" to="/landing"><span>Home</span></Link>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">
                                End User License Agreement
                            </li>
                        </ol>
                    </nav>

                    {/* Terms Content */}
                    <section className="bg-white p-4 p-md-5 shadow-sm rounded main-license-agreement">

                        <h4 className="fw-bold mb-4">1. Introduction</h4>

                        <p>1.1 These terms and conditions (Terms) are entered into between Checkspec Pty Ltd (ACN 688 767 642) (we, us or our) and you, together the Parties and each a Party.</p>

                        <p>1.2 We provide an AI-based tool that provides guidance on building structures and components based on industry standards and best practices, including barcode scanning functionality for compliance verification of building materials (Platform).</p>

                        <p>1.3 You are accessing the Platform as an authorised user of the account holder who is our client (Account Holder). If the Account Holder’s agreement with us is suspended or terminated for any reason, your access to the Platform will also be suspended or terminated.</p>

                        <h4 className="fw-bold mt-5 mb-4">2. Acceptance and Platform Licence</h4>

                        <p>2.1 By clicking on “I accept” (or similar button or checkbox) or by using or accessing the Platform, you accept these Terms.</p>

                        <p>2.2 We may amend these Terms at any time, by providing written notice to you. By accepting or continuing to use the Platform after the notice or 30 days after notification (whichever date is earlier), you agree to the amended Terms. If you do not agree to the amendment, you may cease accessing the Platform.</p>

                        <p>2.3 Subject to your compliance with these Terms, we grant you a personal, non-exclusive, royalty-free, revocable, worldwide, non-transferable licence to use our Platform in accordance with these Terms. All other uses are prohibited without our prior written consent.</p>

                        <p>2.4 When using the Platform, you must not do or attempt to do anything that is unlawful or inappropriate, including:</p>
                        <ul>
                            <li>(a) anything that would constitute a breach of an individual’s privacy…</li>
                            <li>(b) using the Platform to defame, harass, threaten, menace or offend any person…</li>
                            <li>(c) tampering with or modifying the Platform…</li>
                            <li>(d) using data mining or similar tools…</li>
                            <li>(e) facilitating or assisting a third party to do any of the above acts.</li>
                        </ul>

                        <h4 className="fw-bold mt-5 mb-4">3. Access to the Platform</h4>

                        <ul>
                            <li>3.1 You may be required to register on the Platform…</li>
                            <li>3.2 All personal information you provide to us will be treated in accordance with our Privacy Policy.</li>
                            <li>3.3 You agree not to share your login details…</li>
                            <li>3.4 You are responsible for keeping your login details secure…</li>
                        </ul>

                        <h4 className="fw-bold mt-5 mb-4">4. Our Intellectual Property</h4>

                        <p>4.1 You acknowledge and agree that any Intellectual Property or content available on the Platform… will remain vested in us or our licensors.</p>
                        <p>4.2 We authorise you to use Our Intellectual Property solely for your personal use…</p>

                        <p>4.3 You must not, without our prior written consent:</p>
                        <ul>
                            <li>(a) copy any of Our Intellectual Property;</li>
                            <li>(b) reproduce, distribute or publish it to a third party;</li>
                            <li>(c) breach any intellectual property rights connected with the Platform…</li>
                        </ul>

                        <h4 className="fw-bold mt-5 mb-4">5. Warranties</h4>

                        <p>5.1 You represent, warrant and agree that:</p>
                        <ul>
                            <li>(a) you will not use our Platform in any way that competes with our business;</li>
                            <li>(b) there are no legal restrictions preventing you from entering into these Terms;</li>
                            <li>(c) information you provide is true and correct;</li>
                            <li>(d) you have not relied on any representations not stated in these Terms.</li>
                        </ul>

                        <h4 className="fw-bold mt-5 mb-4">6. Liability</h4>

                        <p>6.1 Despite anything to the contrary…</p>
                        <ul>
                            <li>(a) neither Party will be liable for Consequential Loss;</li>
                            <li>(b) liability reduced proportionately…</li>
                            <li>(c) we will have no Liability towards you…</li>
                        </ul>

                        <h4 className="fw-bold mt-5 mb-4">7. Access</h4>

                        <ul>
                            <li>7.1 We may revoke your access to the Platform with 30 days’ notice.</li>
                            <li>7.2 If we suspect breach of Terms… suspension or termination may apply.</li>
                        </ul>

                        <h4 className="fw-bold mt-5 mb-4">8. General</h4>

                        <ul>
                            <li>8.1 Assignment requires written consent.</li>
                            <li>8.2 Disputes require mediation before court action…</li>
                            <li>8.3 Force Majeure applies.</li>
                            <li>8.4 Governing law: New South Wales.</li>
                            <li>8.5 Notices must be in writing to registered contact details.</li>
                            <li>8.6 Severance applies if a provision becomes invalid.</li>
                        </ul>

                        <h4 className="fw-bold mt-5 mb-4">9. Definitions</h4>

                        <ul>
                            <li>9.1 Consequential Loss includes… loss of profit, revenue, business, goodwill, data etc.</li>
                            <li>9.2 Intellectual Property Rights means… patents, copyright, trademarks, trade secrets etc.</li>
                            <li>9.3 Liability means… any loss, claim, cost, damage etc., howsoever arising.</li>
                        </ul>

                        <h4 className="fw-bold mt-5 mb-2">For any questions or notices, please contact:</h4>

                        <p className="mb-0">
                            Checkspec Pty Ltd (ACN 688 767 642)<br />
                            Email: <strong>jjackett@hotmail.com</strong>
                        </p>
                    </section>

                </div>
            </main>

            {/* Footer */}
            <footer className="bg-dark text-white py-4 ">
                <div className="container text-center text-white-50 small">
                    <p className="mb-0">&copy; {new Date().getFullYear()} CheckSpec AI. All rights reserved.</p>
                </div>
            </footer>
        </>
    );
};

export default LicenseAgreement;
