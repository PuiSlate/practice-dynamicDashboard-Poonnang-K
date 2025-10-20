//conditional content
const IsPremiumUser = () => {
    const premium = true;
    return (
    <h2>{premium ? "Thank you for being a premium member!" : "Upgrade to premium to enjoy exclusive features!"}</h2>
    );
 };

 export default IsPremiumUser;