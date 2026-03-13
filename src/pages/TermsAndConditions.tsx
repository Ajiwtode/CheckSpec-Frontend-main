import Navigation from "@/features/landing/Navigation";
import { Link } from "react-router-dom";

const TermsAndConditions = () => {
    return (
        <>
            {/* Navbar */}
            <Navigation />

            {/* Hero Header */}
            <header className="mt-5  text-white pt-4 pb-3 text-center" id="branded-Header">
                <div className="container">
                    <h1 className="fw-bold display-6 display-md-5 display-lg-4 mb-1">Terms &amp; Conditions</h1>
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
                            <li className="breadcrumb-item active" aria-current="page">Terms &amp; Conditions</li>
                        </ol>
                    </nav>

                    <section className="bg-white p-4 p-md-5 shadow-sm rounded main-terms-and-conditions">

                        <h4>Checkspec Terms and Conditions</h4>

                        <p>
                            Welcome to Checkspec! We provide an AI-based tool that provides guidance on building structures and components based on industry standards and best practices, including barcode scanning functionality for compliance verification of building materials (Services), as set out in more detail on our website (Site).
                        </p>

                        <p>
                            In these Terms, when we say you or your, we mean you as an individual if you are accepting these Terms for yourself. If you are accepting these Terms on behalf of an entity (such as your employer) and you are authorised to do so, then you or your means that entity. When we say we, us, or our, we mean Checkspec Pty Ltd (ACN 688 767 642).
                        </p>

                        <p>
                            These terms and conditions (Terms) form our contract with you, and set out our obligations as a service provider and your obligations as a customer. You cannot use the Services unless you agree to these Terms.
                        </p>

                        <p>
                            Some capitalised words in these Terms have defined meanings, and each time that word is used in these Terms it has the same meaning. You can find a list of the defined words and their meaning at the end of these Terms.
                        </p>

                        <h4 className="fw-bold mt-4">AI Technology Disclaimer</h4>

                        <p>
                            You acknowledge and agree that we use artificial intelligence (AI) technology, including generative AI and large language model technologies, to provide the Services (Generated Content). AI technology has inherent limitations and may produce errors, inaccuracies, incomplete information, hallucinations, or biases.
                        </p>

                        <p>
                            In the context of building compliance and material specifications, you acknowledge that AI-generated recommendations and Generated Content may include inaccuracies or misleading information regarding building standards, compliance requirements, or material specifications that could appear realistic or convincing.
                        </p>

                        <p>
                            You are solely responsible for evaluating and verifying the accuracy, reliability, and compliance of any AI-generated recommendations, outputs, or Generated Content before relying on or using it for any building, construction, or compliance purposes. You understand that AI Generated content should not be relied upon without appropriate professional review by qualified engineers, architects, or building compliance experts.
                        </p>

                        <p>
                            Subject to your Consumer Law Rights, all AI-generated outputs and Generated Content are provided "as is" without warranties of any kind. To the maximum extent permitted by law, our liability for any inaccuracy, error, or omission in AI-generated content, recommendations, or outputs is limited to re-supplying the Services or refunding the fees paid for the relevant Service period. The Services do not constitute professional engineering, architectural, legal, or regulatory advice.
                        </p>

                        <h4 className="fw-bold mt-4">OUR DISCLOSURES</h4>

                        <p>Please read these Terms carefully before you accept. We draw your attention to:</p>
                        <ul>
                            <li>our privacy policy (on the Site) which sets out how we will handle your personal information;</li>
                            <li>clause 1.8 (Variations) which sets out how we may amend these Terms;</li>
                            <li>clause 3 (Fees) which sets out important information about payments and recurring services, including whether you can cancel the Services and whether any of the Services auto-renew; and</li>
                            <li>clause 10 (Liability) which sets out exclusions and limitations to our liability under these Terms.</li>
                        </ul>

                        <p>
                            We may receive a benefit (which may include a referral fee or a commission) should you visit certain third party websites through a link in the Services, or for featuring certain goods or services on the Services.
                        </p>

                        <p>These Terms do not intend to limit your rights and remedies at law, including any of your Consumer Law Rights.</p>

                        {/* Section 1 */}
                        <h4 className="fw-bold mt-5">1. Engagement and Term</h4>

                        <p><strong>1.1</strong> These Terms apply from the time you agree to these Terms, until the date these Terms are terminated in accordance with their Terms (Term).</p>

                        <p><strong>1.2</strong> Subject to your compliance with these Terms, we will provide you with access to the Services.</p>

                        <p><strong>1.3</strong> Where we require access to your premises or computer systems in order to provide the Services, you agree to provide us with such access free from risk to the safety of our employees and contractors.</p>

                        <p><strong>1.4</strong> Where the Services include the provision of an application programming interface (API), you agree to only use the API in accordance with the documentation that we provide to you through our Site or otherwise.</p>

                        <p><strong>1.5</strong> We will not be responsible for any other services unless expressly set out in these Terms or on our Site.</p>

                        <p><strong>1.6</strong> If we provide you with access to any new or beta services, you acknowledge that because of the developmental nature of such services, you use them at your own risk and we have no obligation to maintain or provide error corrections. Any new or beta services we provide you with access to are for evaluation purposes only and not for production use, and we may discontinue those services at any time at our sole discretion.</p>

                        <p><strong>1.7</strong> Where you engage third parties to operate alongside the Services (for example, any third-party software systems you wish to integrate with the Services), those third parties are independent of us and you are responsible for (meaning we will not be liable for) the goods or services they provide, unless we expressly agree otherwise.</p>

                        <p><strong>1.8</strong> We may amend these Terms at any time, by providing written notice to you. By clicking “I accept” or continuing to use the Services after the notice or 30 days after notification (whichever date is earlier), you agree to the amended Terms. If you do not agree to the amendment, you should cease using the Services. If you have paid upfront for recurring access to any of the Services (excluding one-time purchases) and you would like to cancel them, please contact us in writing within 30 days of receiving notice to cancel that recurring access and we will issue you a pro-rata refund for such Services.</p>

                        {/* Section 2 */}
                        <h4 className="fw-bold mt-5">2. Account</h4>

                        <p><strong>2.1</strong> You must sign up for an Account in order to access and use the Services.</p>

                        <p><strong>2.2</strong> You may invite Authorised Users to access and use the Services under your Account. You are responsible for ensuring that your Authorised Users comply with these Terms. You may change who your Authorised Users are at any time through your Account, and what access rights or permissions they have when using the Services. Any limitations on the number of Authorised Users you can have will be set out in your Account or on the Services.</p>

                        <p><strong>2.3</strong> While you have an Account with us, you agree to (and to ensure your Authorised Users agree to):
                        </p>
                        <ul>
                            <li>(a) keep your information up-to-date (and ensure it remains true, accurate and complete);</li>
                            <li>(b) keep usernames and passwords secure and confidential, and protect them from misuse or being stolen; and</li>
                            <li>(c) notify us if you become aware of, or have reason to suspect, any unauthorised access to your Account or any logins linked to your Account.</li>
                        </ul>

                        <p><strong>2.4</strong> If you close your Account, you and your Authorised Users will lose access to the Services.</p>

                        {/* Section 3 */}
                        <h4 className="fw-bold mt-5">3. Fees</h4>

                        <p><strong>3.1</strong> You may choose to purchase Services from us, as set out on our Site (Paid Services). Paid Services may include one-time purchases or recurring Services. You must pay all amounts due under these Terms in accordance with these Terms or as set out on our Site (as applicable).</p>

                        <p><strong>3.2</strong> We may offer free trials for certain Paid Services. At the end of the free trial, you will either begin to be charged for the Paid Service or lose access to it (unless you sign up to it as a Paid Service), as specified in the trial offer you sign up to.</p>

                        <p><strong>3.3</strong> Details of our Paid Services, including features, limitations, fees and billing cycles (for recurring services) are set out on our Site. For recurring services, you will be billed on a regular basis, as set out on our Site, at the beginning of each billing cycle. All other Paid Services must be paid for at the time you order the Service.</p>

                        <p><strong>3.4</strong> You may upgrade or downgrade any recurring Services at any time through your Account. Changes to your recurring Services will take effect as follows:
                        </p>
                        <ul>
                            <li>(a) Upgrades: Immediately, with pro-rata charges applied for the current billing cycle.</li>
                            <li>(b) Downgrades: At the beginning of the next billing cycle.</li>
                        </ul>

                        <p><strong>3.5</strong> Cancellation: All recurring Services continue for the agreed Service term (that you selected when purchasing the Service) (Service Term). At the end of each Service Term, provided you have paid all fees owing, your recurring Services will be automatically renewed for the same term. If you wish to cancel your recurring Services, you may do so through your Account. Your cancellation will take effect at the end of your current Service Term, and the recurring Services will not be renewed (meaning you will need to continue paying all fees due up until your current Service Term ends). If you are on an annual Service Term, we will provide you with a renewal reminder at least 30 days prior to the Services renewing.</p>

                        <p><strong>3.6</strong> Our payments methods will be set out at the time you purchase the Services. If you choose to pay your fees using one of our third-party payment processors, you may need to accept their terms and conditions (if this is the case, these will be set out at the time you make payment).</p>

                        <p><strong>3.7</strong> You must not pay, or attempt to pay, any fees due under these Terms or as a result of your use of the Services by fraudulent or unlawful means. If you make payment by debit or credit card, you must be the authorised card holder. If payment is made by direct debit, by providing your bank account details and accepting these Terms, you authorise our nominated third-party payment processor to debit your bank account, and you confirm that you are either the holder or an authorised signatory of that bank account.</p>

                        <p><strong>3.8</strong> If any fees due under these Terms or as a result of your use of the Services are not paid on time, we may:
                        </p>
                        <ul>
                            <li>(a) suspend your access to the Services; and</li>
                            <li>(b) charge interest on any overdue payments at a rate equal to the Reserve Bank of Australia’s cash rate, from time-to-time, plus 2% per annum, calculated daily and compounding monthly.</li>
                        </ul>

                        <p><strong>3.9</strong> You are responsible for paying any levies or taxes associated with your use of the Services, for example sales taxes, value-added taxes or withholding taxes (unless we are required by law to collect these on your behalf).</p>

                        {/* Section 4 */}
                        <h4 className="fw-bold mt-5">4. Licence</h4>

                        <p><strong>4.1</strong> During the Term, we grant you and your Authorised Users a right to use our basic Services in accordance with these Terms. This right cannot be passed on or transferred to any other person.</p>

                        <p><strong>4.2</strong> When you purchase our Paid Services, your access rights will vary based on the type of service. For recurring services, we grant you and your Authorised Users a right to access the relevant Services only for the duration that you continue to pay for the Service, subject to these Terms. These rights cannot be passed on or transferred to any other person.</p>

                        <p><strong>4.3</strong> You must not (and you must ensure that your Authorised Users do not):
                        </p>
                        <ul>
                            <li>(a) access or use the Services in any way that is improper or breaches any laws, infringes any person's rights (for example, intellectual property rights and privacy rights), or gives rise to any civil or criminal liability;</li>
                            <li>(b) interfere with or interrupt the supply of the Services, or any other person’s access to or use of the Services;</li>
                            <li>(c) introduce any viruses or other malicious software code into the Services;</li>
                            <li>(d) use any unauthorised or modified version of the Services, including but not limited to for the purpose of building similar or competitive software or for the purpose of obtaining unauthorised access to the Services;</li>
                            <li>(e) attempt to access any data or log into any server or account that you are not expressly authorised to access;</li>
                            <li>(f) use the Services in any way that involves service bureau use, outsourcing, renting, reselling, sublicensing, concurrent use of a single user login, or time-sharing;</li>
                            <li>(g) circumvent user authentication or security of any of our networks, accounts or hosts or those of any third party; or</li>
                            <li>(h) access or use the Services to transmit, publish or communicate material that is, defamatory, offensive, abusive, indecent, menacing, harassing or unwanted.</li>
                        </ul>

                        <p><strong>4.4</strong> If the Services include API access, you agree to:
                        </p>
                        <ul>
                            <li>(a) use APIs only in accordance with our documentation and usage policies;</li>
                            <li>(b) comply with any rate limits, usage restrictions, and security requirements we specify;</li>
                            <li>(c) maintain the confidentiality of API credentials and not share them with third parties;</li>
                            <li>(d) not use APIs in any way that could damage, disable, or impair our systems; and</li>
                            <li>(e) acknowledge that we may suspend or terminate API access for misuse or breach of these Terms.</li>
                        </ul>

                        <p><strong>4.5</strong> We may modify API functionality, impose usage limits, or discontinue API access at any time with 30 days’ notice in writing.</p>

                        {/* Section 5 */}
                        <h4 className="fw-bold mt-5">5. Artificial Intelligence</h4>

                        <p><strong>5.1</strong> Although we use AI systems to provide the Services, we agree that we will not use any of your Personal Information to train, develop, improve or enhance any artificial intelligence or machine learning models, algorithms or systems, whether owned by us or any third party.</p>

                        <p><strong>5.2</strong> The Services incorporate third-party artificial intelligence services, APIs, and machine learning platforms. You acknowledge that:
                        </p>
                        <ul>
                            <li>(a) we are not responsible for the availability, performance, accuracy, or security of third-party AI services;</li>
                            <li>(b) third-party AI service providers have their own terms of service and privacy policies that may apply to your use of the Services;</li>
                            <li>(c) we may need to share Your Data with third-party AI providers to deliver the Services, subject to clause 5.1; and</li>
                            <li>(d) disruptions to third-party AI services may affect the availability or functionality of our Services.</li>
                        </ul>

                        <p><strong>5.3</strong> You acknowledge that we use AI technology to provide the Services, which has inherent limitations and may produce errors, inaccuracies, hallucinations, or biases, particularly regarding building standards and compliance requirements. You are solely responsible for verifying all AI-generated recommendations through qualified professionals before use. Subject to Consumer Law Rights, AI outputs are provided "as is" without warranties, our liability for AI inaccuracies is limited to re-supplying Services or refunding fees (with further liability limitations set out in clause 10), and the Services do not constitute professional advice.</p>

                        {/* Section 6 */}
                        <h4 className="fw-bold mt-5">6. Availability, Disruption and Downtime</h4>

                        <p><strong>6.1</strong> While we strive to maintain high availability, we do not guarantee uninterrupted access to the Services. We target 99.5% monthly uptime for our Services, excluding scheduled maintenance windows (which we will communicate in advance where reasonably practicable). This target is an objective only and does not create contractual obligations or entitle you to credits or compensation.</p>

                        <p><strong>6.2</strong> The Services may interact with, or be reliant on, products or services provided by third parties, such as cloud hosting service providers. To the maximum extent permitted by law, we are not liable for disruptions or downtime caused or contributed to by these third parties.</p>

                        <p><strong>6.3</strong> We will try to provide you with reasonable notice, where possible, of any disruptions to your access to the Services.</p>

                        {/* Section 7 */}
                        <h4 className="fw-bold mt-5">7. Intellectual Property and Data</h4>

                        <p><strong>7.1</strong> We own all intellectual property rights in the Services. This includes how the Services look and function, as well as our copyrighted works, trademarks, inventions, designs and other intellectual property. You agree not to copy or otherwise misuse our intellectual property without our written permission (for example, to reverse engineer or discover the source code of our intellectual property), and you must not alter or remove any confidentiality, copyright or other ownership notice placed on the Services.</p>

                        <p><strong>7.2</strong> We own or have licenses to all content displayed on the Services, including pre-existing data, databases, algorithms, and training materials (Platform Content). You do not have any ownership rights in any Platform Content. Subject to your compliance with these Terms, we grant you a non-exclusive, revocable, non-sublicensable and non-transferable licence to view and use the Platform Content, solely for your own internal business use.</p>

                        <p><strong>7.3</strong> You retain all ownership rights in any data, information, content, materials, or other information that you or your Authorised Users input, upload, submit, or otherwise provide to us through the Services (Your Data). By using the Services, you grant us a limited, non-exclusive licence to use Your Data solely for the purpose of providing the Services to you, including processing through AI systems to generate outputs and recommendations.</p>

                        <p><strong>7.4</strong> All outputs, recommendations, reports, analyses, and content generated by the Services based on Your Data or through your use of the Services (AI Outputs) are owned by you upon generation. However, you acknowledge that:
                        </p>
                        <ul>
                            <li>(a) AI Outputs may incorporate elements derived from our Platform Content and proprietary algorithms;</li>
                            <li>(b) AI Outputs may contain inaccuracies and should be independently verified; and</li>
                            <li>(c) we retain no ownership rights in AI Outputs but may use anonymised, aggregated data derived from such outputs for service improvement purposes as set out in clause 7.7.</li>
                        </ul>

                        <p><strong>7.5</strong> You must not (and must ensure that your Authorised Users do not), unless expressly authorised by us or these Terms:
                        </p>
                        <ul>
                            <li>(a) circumvent or disable any content protection system or technical protection measure used in the Services or the Platform Content;</li>
                            <li>(b) copy or modify, in whole or in part, any of the Platform Content;</li>
                            <li>(c) reproduce, retransmit, distribute, disseminate, sell, publish broadcast or otherwise commercialise the Platform Content to any third party; or</li>
                            <li>(d) breach, or allow any third party to breach, any intellectual property rights in the Platform Content.</li>
                        </ul>

                        <p><strong>7.6</strong> We may use any feedback or suggestions that you give us in any manner which we see fit (for example, to develop new features), and no benefit will be owed to you as a result of any use by us of your feedback or suggestions.</p>

                        <p><strong>7.7</strong> When you use the Services, we may create anonymised statistical data from your usage of the Services (for example, through aggregation). Once anonymised, we own that data and may use it for our own purposes, such as to provide and improve the Services, to develop new services or product offerings, to identify business trends, and for other uses we communicate to you. This may include making such anonymised data publicly available, provided it is not compiled using a sample size small enough to make your data or identity identifiable.</p>

                        <p><strong>7.8</strong> This clause 7 will survive the termination or expiry of these Terms.</p>

                        {/* Section 8 */}
                        <h4 className="fw-bold mt-5">8. Confidential Information and Personal Information</h4>

                        <p><strong>8.1</strong> While using the Services, you may share confidential information with us, and you may become aware of confidential information about us. You agree not to use our confidential information, and to take reasonable steps to protect our confidential information from being disclosed without our permission, and we agree to do the same for your confidential information. This also means making sure that any Authorised Users, employees, contractors, professional advisors or agents of ours or yours only have access to confidential information on a ‘need-to-know basis’ (in other words, the disclosure is absolutely necessary), and that they also agree to not misuse or disclose such confidential information.</p>

                        <p><strong>8.2</strong> However, either you or we may share confidential information with legal or regulatory authorities if required by law to do so.</p>

                        <p><strong>8.3</strong> We collect, hold and disclose and use any Personal Information you provide to us in accordance with our privacy policy, available on the Site, and applicable privacy laws.</p>

                        <p><strong>8.4</strong> You must only disclose Personal Information to us if you have the right to do so (such as having the individual’s express consent).</p>

                        <p><strong>8.5</strong> We may need to disclose Personal Information to third parties, such as our related companies or our service providers (for example, IT and administrative service providers and our professional advisors).</p>

                        <p><strong>8.6</strong> Where we are required by law to report on our activities, you acknowledge that from time to time we may request certain information from you in order to meet our requirements, and you agree to provide us with such information within the timeframes reasonably requested by us.</p>

                        <p><strong>8.7</strong> This clause 8 will survive the termination or expiry of these Terms.</p>

                        {/* Section 9 */}
                        <h4 className="fw-bold mt-5">9. Consumer Law Rights</h4>

                        <p><strong>9.1</strong> In some jurisdictions, you may have guarantees, rights or other remedies provided by law (Consumer Law Rights), and these Terms do not restrict your Consumer Law Rights. We will only be bound by your Consumer Law Rights and the express wording of these Terms.</p>

                        <p><strong>9.2</strong> Subject to your Consumer Law Rights, we do not provide a refund for a change of mind or change in circumstance.</p>

                        <p><strong>9.3</strong> If you accept these Terms in Australia, nothing in these Terms should be interpreted to exclude, restrict or modify the application of, or any rights or remedies you may have under, any part of the Australian Consumer Law (as set out in Schedule 2 of the Competition and Consumer Act 2010 (Cth)).</p>

                        <p><strong>9.4</strong> This clause 9 will survive the termination or expiry of these Terms.</p>

                        {/* Section 10 */}
                        <h4 className="fw-bold mt-5">10. Liability</h4>

                        <p><strong>10.1</strong> To the maximum extent permitted by law, we will not be liable for, and you release us from liability for, any Liability caused or contributed to by, arising from or in connection with:
                        </p>
                        <ul>
                            <li>(a) your computing environment (for example, your hardware, software, information technology and telecommunications services and systems); or</li>
                            <li>(b) any use of the Services by a person or entity other than you or your Authorised Users.</li>
                        </ul>

                        <p><strong>10.2</strong> Regardless of whatever else is stated in these Terms, to the maximum extent permitted by law:
                        </p>
                        <ul>
                            <li>(a) neither we or you are liable for any Consequential Loss;</li>
                            <li>(b) a party’s liability for any Liability under these Terms will be reduced proportionately to the extent the relevant Liability was caused or contributed to by the actions (or inactions) of the other party, including any failure by the other party to mitigate its loss;</li>
                            <li>(c) (where the Services are not ordinarily acquired for personal, domestic or household use or consumption) in respect of any failure by us to comply with relevant Consumer Law Rights or any inaccuracy, error, or omission in AI Generated Content, recommendations, or outputs, our Liability is limited (at our discretion) to supplying the Services again or paying the cost of having the Services supplied again; and</li>
                            <li>(d) our aggregate liability to you for any Liability arising from or in connection with these Terms will be limited to the amount of any fees paid by you to us during the 12 months immediately preceding the event giving rise to the Liability, or if you have not paid for the Service, to AU$1,000.</li>
                        </ul>

                        <p><strong>10.3</strong> This clause 10 will survive the termination or expiry of these Terms.</p>

                        {/* Section 11 */}
                        <h4 className="fw-bold mt-5">11. Suspension and Termination</h4>

                        <p><strong>Suspension</strong></p>

                        <p><strong>11.1</strong> We may suspend your access to the Services where we reasonably believe there has been any unauthorised access to or use of the Services (such as the unauthorised sharing of login details for the Services). If we suspend your access to the Services, we will let you know within a reasonable time of doing so, and we will work with you to resolve the matter, or if it cannot be resolved, then we may terminate these Terms and your access to the Services will end.</p>

                        <p><strong>Termination</strong></p>

                        <p><strong>11.2</strong> We may terminate these Terms (meaning you will lose access to the Services, and any recurring Services will be cancelled) if:</p>
                        <ul>
                            <li>(a) you fail to pay your fees when they are due;</li>
                            <li>(b) you or your Authorised Users breach these Terms and do not remedy that breach within 14 days of us notifying you of that breach;</li>
                            <li>(c) you or your Authorised Users breach these Terms and that breach cannot be remedied; or</li>
                            <li>(d) we decide to discontinue the Services, in which case we will provide you with at least 90 days’ written notice and if you have paid upfront for ongoing access to any of the Services (excluding one-time purchases) we will issue you a pro-rata refund for such Services; or</li>
                            <li>(e) you experience an insolvency event (including but not limited to bankruptcy, receivership, voluntary administration, liquidation, or entering into creditors’ schemes of arrangement).</li>
                        </ul>

                        <p><strong>11.3</strong> You may terminate these Terms if:</p>
                        <ul>
                            <li>(a) we breach these Terms and do not remedy that breach within 14 days of you notifying us of that breach; or</li>
                            <li>(b) we breach these Terms and that breach cannot be remedied, and if you have paid fees for recurring Services upfront, you will be issued a pro-rata refund of any unused part of those fees based on the portion of the then-current Services period remaining.</li>
                        </ul>

                        <p><strong>11.4</strong> You may also terminate these Terms at any time by notifying us through your Account or to our email for notices (as set out in clause 12.8), and if you have purchased any recurring services, termination will take effect at the end of your current Services period.</p>

                        <p><strong>11.5</strong> Upon termination of these Terms, we will retain Your Data (including copies) as required by law or regulatory requirements.</p>

                        <p><strong>11.6</strong> Termination of these Terms will not affect any other rights or liabilities that we or you may have.</p>

                        <p><strong>11.7</strong> This clause 11 will survive the termination or expiry of these Terms.</p>

                        {/* Section 12 */}
                        <h4 className="fw-bold mt-5">12. General</h4>

                        <p><strong>12.1</strong> Assignment: You may not transfer or assign these Terms (including any benefits or obligations you have under these Terms) to any third party without our prior written consent. We may assign or transfer these Terms to a third party, or transfer any debt owed by you to us to a debt collector or other third party.</p>

                        <p><strong>12.2</strong> Disputes: Neither we or you may commence court proceedings relating to any dispute, controversy or claim arising from, or in connection with, these Terms (including any question regarding its existence, validity or termination) (Dispute) unless we and you first meet (in good faith) to resolve the Dispute. Nothing in this clause will operate to prevent us or you from seeking urgent injunctive or equitable relief from a court of appropriate jurisdiction.</p>

                        <p>If the Dispute is not resolved at that initial meeting:</p>
                        <ul>
                            <li>(a) where you are resident or incorporated in Australia, refer the matter to mediation, administered by the Australian Disputes Centre in accordance with Australian Disputes Centre Guidelines for Commercial Mediation; or</li>
                            <li>(b) where you are not resident or incorporated in Australia, refer the matter to arbitration administered by the Australian Centre for International Commercial Arbitration, with such arbitration to be conducted in Sydney, New South Wales, before one arbitrator, in English and in accordance with the ACICA Arbitration Rules.</li>
                        </ul>

                        <p><strong>12.3</strong> Events Outside Our Control: We will not be liable for any delay or failure to perform our obligations (including the Services), if such delay or failure is caused or contributed to by an event or circumstance beyond our reasonable control.</p>

                        <p><strong>12.4</strong> Governing law: These Terms are governed by the laws of New South Wales, and any matter relating to these Terms is to be determined exclusively by the courts in New South Wales and any courts entitled to hear appeals from those courts.</p>

                        <p><strong>12.5</strong> Illegal Requests: We reserve the right to refuse any request for or in relation to the Services that we deem inappropriate, unethical, unreasonable, illegal or otherwise non-compliant with these Terms.</p>

                        <p><strong>12.6</strong> Marketing: You agree that we may send you electronic communications about our products and services. You may opt-out at any time by using the unsubscribe function in our electronic communications.</p>

                        <p><strong>12.7</strong> Nature of Legal Relationship: These Terms do not create, and should not be interpreted so as to create, a partnership, joint venture, employment or agency relationship between us and you.</p>

                        <p><strong>12.8</strong> Notices: Any notice you send to us must be sent to the email set out at the beginning of these Terms. Any notice we send to you will be sent to the email address registered against your Account.</p>

                        <p><strong>12.9</strong> Professional Services Disclaimer: The Services do not constitute, and are not a substitute for, professional engineering, architectural, legal, regulatory, or risk management advice. You acknowledge that you should seek independent professional advice before making any decisions based on information provided through the Services.</p>

                        <p><strong>12.10</strong> Publicity: You agree that we may, with your written consent, advertise or publicise the fact you are a customer of ours, for example on the Site or in our promotional material, and you grant us a right to display and use your logo and branding solely for that purpose.</p>

                        {/* Section 13 */}
                        <h4 className="fw-bold mt-5">13. Definitions</h4>

                        <p><strong>13.1</strong> In these Terms:</p>

                        <p><strong>Account</strong> means an account accessible to the individual or entity who signed up to the Services, under which Authorised Users may be granted with access.</p>

                        <p><strong>Authorised User</strong> means a user that you have invited to use the Services through your Account.</p>

                        <p><strong>Consequential Loss</strong> includes any consequential loss, special or indirect loss, real or anticipated loss of profit, loss of benefit, loss of revenue, loss of business, loss of goodwill, loss of opportunity, loss of savings, loss of reputation, loss of use and/or loss or corruption of data, whether under statute, contract, equity, tort (including negligence), indemnity or otherwise. However, your obligation to pay us any amounts for access to or use of the Services (including the Services) will not constitute “Consequential Loss”.</p>

                        <p><strong>Liability</strong> means any expense, cost, liability, loss, damage, claim, notice, entitlement, investigation, demand, proceeding or judgment (whether under statute, contract, equity, tort (including negligence), indemnity or otherwise), howsoever arising, whether direct or indirect and/or whether present, unascertained, future or contingent and whether involving a third party or us or you or otherwise.</p>

                        <p><strong>Personal Information</strong> means any information or opinion about an identified individual, or an individual who is reasonably identifiable, whether the information or opinion is true or not, and whether the information or opinion is recorded in a tangible form or not.</p>

                        <p><strong>Services</strong> means the services we provide to you, as detailed at the beginning of these Terms.</p>

                        <p><strong>Your Data</strong> means any data, information, content, materials, or other information that you or your Authorised Users input, upload, submit, or otherwise provide to us through the Services, including but not limited to building specifications, project data, scan results, and user-generated content.</p>

                        <h4 className="fw-bold mt-5 mb-2">For any questions or notices, please contact:</h4>

                        <p className="mb-0">
                            Checkspec Pty Ltd (ACN 688 767 642)<br />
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

export default TermsAndConditions;
