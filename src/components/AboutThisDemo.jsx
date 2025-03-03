export function AboutThisDemo() {

    return (
        <>

            <button id="offcanvasButton" className="btn btn-success" type="button" data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasRight" aria-controls="offcanvasRight"><i
                    className="bi bi-arrow-up-circle fs-3"></i>&nbsp;&nbsp; <span className="fs-5">About this demo</span></button>

            <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
                <div className="offcanvas-header">
                    <img className="wg-header-logo" src={require('../images/logo.svg').default} alt="Woodgrove logo" />
                    <h3 id="offcanvasRightLabel">&nbsp; About this demo</h3>
                    <button type="button" className="btn-close text-reset btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div className="offcanvas-body">
                    <p>
                        Microsoft Entra External ID offers solutions that let you quickly add intuitive, user-friendly sign-up and sign-up experiences for your customer apps.
                    </p>
                    <p>
                        Microsoft Entra External ID <a href='https://learn.microsoft.com/en-us/entra/external-id/customers/concept-native-authentication'>native authentication</a> allows you to have full control over the design of your mobile, desktop and single page application sign-in experiences.
                        It lets you create visually appealing, pixel-perfect authentication screens that seamlessly blend into your app’s interface. This approach allows for full customization of the user interface, including design elements, logo placement, and layout, ensuring a consistent and branded look.
                    </p>
                    <p>
                        The Woodgrove Airline live demo shows the native authentication user experiences that can be set up for your single-page apps.
                    </p>

                    <p>
                        <i className="bi bi-info-circle-fill offcanvas-icon"></i> Guidance on using the <a href='https://learn.microsoft.com/en-us/entra/identity-platform/reference-native-authentication-api'>Native authentication API</a> in a <a href='https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-native-authentication-cors-solution-production-environment'>single-page application</a>.
                    </p>
                </div>
            </div>

        </>);
}