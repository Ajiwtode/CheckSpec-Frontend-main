import Navigation from "@/features/landing/Navigation";
import { Link } from "react-router-dom";
import "./../styles/global.scss";

const PrivacyPolicy = () => {
    return (
        <>
            {/* Navbar */}
            <Navigation />
 
            {/* Branded Header */}
            <header className=" mt-5 text-white pt-4 pb-3 text-center" id="branded-Header">
                <div className="container">
                    <h1 className="fw-bold display-6 display-md-5 display-lg-4">Privacy Policy</h1>
                </div>
            </header>

            <main className="py-4 bg-light">
                <div className="container">
 
                    {/* Breadcrumb */}
                    <nav aria-label="breadcrumb" className="mb-4 ">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link to="/landing" className="text-decoration-none"><span>Home</span></Link>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">
                                Privacy Policy
                            </li>
                        </ol>
                    </nav>
 
                    {/* Policy Document */}
                    <section className="bg-white main-privacy-policy p-4 p-md-5 shadow-sm rounded">

                        <h5 className="fw-semibold ">CHECKSPEC PTY LTD – PRIVACY POLICY</h5>

                        <p >Checkspec Pty Ltd (ABN 14 688 767 642) (we, us or our), understands that protecting your personal information is important. This Privacy Policy sets out our commitment to protecting the privacy of personal information provided to us, or collected by us, when interacting with you.</p>

                        <p>This Privacy Policy takes into account the requirements of the Privacy Act 1988 (Cth) and the Australian Privacy Principles, as well as the New Zealand Privacy Act 2020 and the Information Privacy Principles.</p>
 
                        <h5 className="fw-semibold mt-4">The information we collect</h5>
 
                        <p><strong>Personal information:</strong> is information or an opinion, whether true or not and whether recorded in a material form or not, about an individual who is identified or reasonably identifiable.</p>
 
                        <p>The types of personal information we may collect about you include:</p>
                        <ul>
                            <li>basic identifying and contact information, such as your name, email or phone number;</li>
                            <li>details about payments to you from us and from you to us and other details of products and services you have purchased from us or we have purchased from you;</li>
                            <li>information you provide to us when you participate in any interactive features, including surveys, feedback forms, contests, promotions, activities or events;</li>
                            <li>your preferences in receiving marketing from us and our third parties and your communication preferences</li>
                            <li>if we need to verify your identity (for example, because we have a legal obligation to do so), your government-issued identification and proof of address documents;</li>
                            <li>if you access any software or websites we make available to you, details about your use of such platforms, which may include username and password details, your internet protocol (IP) address, your search queries or browsing behaviour (including through the use of cookies, tracking pixels, and other analytics tools); or</li>
                            <li>where you are a worker of ours or applying for a role with us, your professional history such as your previous positions and professional experience, or whether you hold required authorisations or licences (if applicable).</li>
                        </ul>
 
                        <p><strong>Sensitive information</strong> is a sub-set of personal information… We do not actively request sensitive information… we will only use it as required or authorised by law.</p>
 
                        <h5 className="fw-semibold mt-4">How we collect personal information</h5>
 
                        <p>We collect personal information in a variety of ways, including:</p>
                        <ul>
                            <li>when you provide it directly to us…</li>
                            <li>when you complete a form…</li>
                            <li>when you use any software or website we operate…</li>
                            <li>from publicly available sources.</li>
                        </ul>
 
                        <h5 className="fw-semibold mt-4">Why we collect, hold, use and disclose personal information</h5>
 
                        <p>We collect, hold, use and disclose your personal information for the following purposes:</p>
                        <ul>
                            <li>to work with you as a customer or supplier of our business;</li>
                            <li>to contact and communicate with you…</li>
                            <li>for internal record keeping…</li>
                            <li>for analytics, market research and business development…</li>
                            <li>for advertising and marketing…</li>
                            <li>to run promotions, competitions and/or offer additional benefits…</li>
                            <li>if you have applied for employment…</li>
                            <li>to comply with our legal obligations…</li>
                        </ul>
 
                        <h5 className="fw-semibold mt-4">Our disclosures of personal information to third parties</h5>
 
                        <p>We will only disclose your personal information to third parties where it is necessary…</p>
                        <ul>
                            <li>employees, contractors and/or related entities;</li>
                            <li>IT service providers…</li>
                            <li>marketing or advertising providers;</li>
                            <li>professional advisors…</li>
                            <li>payment systems operators or processors;</li>
                            <li>agents or business partners;</li>
                            <li>if we merge, acquire or sell assets…</li>
                            <li>courts, tribunals and regulatory authorities where required;</li>
                            <li>third-party analytics and cookie services; and</li>
                            <li>any other third parties as permitted by law.</li>
                        </ul>
 
                        <h5 className="fw-semibold mt-4">Overseas disclosure</h5>
 
                        <p><strong>Australian Residents:</strong> We store your personal information in Australia…</p>
                        <p><strong>New Zealand Residents:</strong> Before disclosing any personal information to an overseas recipient…</p>
                        <ul>
                            <li>you have authorised the disclosure…</li>
                            <li>recipient subject to Privacy Act 2020;</li>
                            <li>recipient provides comparable safeguards;</li>
                            <li>recipient in prescribed binding scheme/country; or</li>
                            <li>protected via contractual safeguards.</li>
                        </ul>
 
                        <h5 className="fw-semibold mt-4">Your rights and controlling your personal information</h5>
 
                        <p><strong>Your choice:</strong> …may affect our ability to work with you.</p>
                        <p><strong>Information from third parties:</strong> …you represent and warrant consent.</p>
                        <p><strong>Restrict and unsubscribe:</strong> …opt-out any time.</p>
                        <p><strong>Access:</strong> You may request access… some limits apply.</p>
                        <p><strong>Correction:</strong> Request updates where inaccurate… limits may apply.</p>
                        <p><strong>Complaints:</strong> We will investigate and respond promptly…</p>
 
                        <h5 className="fw-semibold mt-4">Storage and security</h5>
 
                        <p>We are committed to ensuring that the personal information we collect is secure… internet transmission at your own risk.</p>
 
                        <h5 className="fw-semibold mt-4">User-Generated Content</h5>
 
                        <p>Content you submit publicly may be used by others outside our control…</p>
 
                        <h5 className="fw-semibold mt-4">Cookies and Analytics</h5>
 
                        <p>We may use cookies, tracking pixels… for analytics and retargeting…</p>
 
                        <p><strong>Google Analytics:</strong> We and third-party vendors… You can opt-out via browser tools/plugins.</p>
 
                        <p><strong>Facebook/Meta Analytics:</strong> We may use Meta Pixel, etc… you may control via Meta privacy settings.</p>
 
                        <h5 className="fw-semibold mt-4">Links to other websites</h5>
 
                        <p>We are not responsible for privacy practices of external websites…</p>
 
                        <h5 className="fw-semibold mt-4">Use of location services data</h5>
 
                        <p>We collect location data for… security, fraud detection, reporting… Disabling may affect service.</p>
 
                        <h5 className="fw-semibold mt-4">Use of Artificial Intelligence (AI)</h5>
 
                        <p><strong>Overview:</strong> We may use AI technologies…</p>
 
                        <p><strong>How we use AI:</strong></p>
                        <ul>
                            <li>analysis and processing;</li>
                            <li>generate/modify content;</li>
                            <li>optimise services;</li>
                            <li>automate tasks;</li>
                            <li>personalisation;</li>
                            <li>quality assurance;</li>
                            <li>customer support.</li>
                        </ul>
 
                        <p><strong>Data Protection and Security:</strong> We ensure providers protect personal information.</p>
                        <p><strong>Your Rights and our Commitments:</strong> We maintain transparency, oversight and error checking.</p>
 
                        <h5 className="fw-semibold mt-4">Automated Decision-Making</h5>
 
                        <p>We use automated systems for marketing guidance… not for legally-significant decisions.</p>
 
                        <h5 className="fw-semibold mt-4">Amendments</h5>
 
                        <p>We may vary this Privacy Policy… please check regularly.</p>
 
                        <h5 className="fw-semibold mt-4">For any questions or notices, please contact:</h5>
 
                        <p className="mb-0">
                            Checkspec Pty Ltd (ABN 14 688 767 642)<br />
                            Email: <strong>jjackett@hotmail.com</strong>
                        </p>
                    </section>
 
                </div>
            </main>
 
            {/* Footer */}
            <footer className="bg-dark text-white py-4">
                <div className="container text-center text-white-50 small">
                    <p className="mb-0">&copy; {new Date().getFullYear()} CheckSpec AI. All rights reserved.</p>
                </div>
            </footer>
        </>
    );
};
 
export default PrivacyPolicy;