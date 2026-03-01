import React, {useState} from "react";
import './AddWordForm.css';

const AddWordForm = ({onAddWord}) => {
    const [word, setWord] = useState('');
    const [translation, setTranslation] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (word.trim() === '' || translation.trim() === '') {
            alert('Please fill in both fields.');
            return;
        }

        onAddWord({word, translation});
        setWord('');
        setTranslation('');
    };

    return (
        <form className="add-word-form" onSubmit={handleSubmit}>
            <input 
            type="text"
            placeholder="English Word" 
            value={word}
            onChange={e => setWord(e.target.value)}
            />

            <input 
            type="text" 
            placeholder="Translation"
            value={translation}
            onChange={e => setTranslation(e.target.value)}
            />

            <button type="submit">Add a word</button>
        </form>
    );
};

export default AddWordForm;