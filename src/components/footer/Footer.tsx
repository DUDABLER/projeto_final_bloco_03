import { FacebookLogo, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react";

function Footer() {
    let data = new Date().getFullYear();

    return (
        <div className="w-full flex justify-center bg-teal-900 text-white border-t-4 border-teal-950">
            <div className="container flex flex-col items-center py-6 gap-3">
                <p className='text-lg font-extrabold tracking-wide'>
                    FarmaVida Generation | Copyright: {data}
                </p>
                <p className='text-sm font-semibold text-teal-300'>Acesse nossas redes sociais</p>
                
                <div className='flex gap-4 pt-1'>
                    <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-all">
                        <LinkedinLogo size={42} weight='bold' />
                    </a>
                    <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-all">
                        <InstagramLogo size={42} weight='bold' />
                    </a>
                    <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-all">
                        <FacebookLogo size={42} weight='bold' />
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Footer;