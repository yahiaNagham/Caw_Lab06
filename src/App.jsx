import ProfileCard from './components/profileCard';

function App() {
    return (
        <div>
            <h1 >My Team</h1>
            <ProfileCard
                name="Yahia Naghaem"
                role="Frontend Engineer"
                email="nagham.yahia@univ-constantine2.dz"
            />
            <ProfileCard
                name="Douas Souha"
                role="Backend Engineer"
                email="souha.douas@univ-constantine2.dz"
            />
        </div>
    );
}
export default App;