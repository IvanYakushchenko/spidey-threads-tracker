import starkIndustryLogo from '../assets/images/Stark_Industries_Logo.png'

function Footer(){
    return(
        <>
        <footer className="w-full flex justify-center items-center pt-6">
                <img
                    src={starkIndustryLogo}
                    alt="Stark Industries Logo"
                    className="w-full max-w-[200px] h-12 object-contain pixelated brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
                />
        </footer>
        </>
    )
}

export default Footer;