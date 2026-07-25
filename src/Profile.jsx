import { useState } from "react"; 

function MusicianProfile(props){
    const { name, grade, ensemble, instrument, musicpun, profileURL} = props;
    const [showPun, setShowPun] = useState(false);

    const togglePun = () => {
        setShowPun(!showPun);
    }

    return(
        <div
        style={{
            maxWidth: '350px',
            padding: '20px',
            borderRadius: '5%',
            textAlign: 'left',
            margin: '20px auto',
            backgroundColor: '#f9f9f9',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
        }}
        >
        <div style={{ display: 'flex' }}>
        <img 
        src={profileURL}
        style={{ width: '100px', height: '100px', objectFit: 'cover', marginBottom: '12px' }}
        />
        <h1 style = {{ color: 'black', fontSize: '40px', paddingLeft: '12px' }}>{name}</h1>
        </div>
        <p><b>Grade: </b>{grade}</p>
        <p><b>Ensemble: </b>{ensemble}</p>
        <p><b>Instrument: </b>{instrument}</p>
        <button onClick={togglePun} style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', backgroundColor: '#8fc9f2', color: 'white', marginTop: '20px', marginBottom: '20px' }}
        >{showPun ? "Hide" : "Personal Statement"}</button>
        {showPun && <p style={{ marginBottom: '12px' }}>"{musicpun}"</p>}
        </div>
    );
}

export default MusicianProfile;