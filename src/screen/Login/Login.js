import Swal from 'sweetalert2';
const Loginjs = (title, text, icon) => {
    Swal.fire({
        title: title,
        text: text,
        icon: icon,
        footer: "<a href=\"#\">Why do I have this issue?</a>"
    });

}
export default Loginjs;