const fs = require('fs');
const prompt = require('prompt-sync')();

let cloud = {
    memories: [],
    documents: [],
    personal: []
};



cloud = JSON.parse(fs.readFileSync('jsclouddata.json', 'utf-8'))

while (true){
    console.log('====== JSCLOUD');
    console.log('1. Store Memory Notes');
    console.log('2. Store Documents');
    console.log('3. Store Personal Notes');
    console.log('4. View Memories');
    console.log('5. View Documents');
    console.log('6. View Personal');
    console.log('7. Save Cloud');
    console.log('8. Exit');

    const choice = prompt('Choose: ');

    if (choice === '1'){
        const memory_name = prompt('Name memory note: ');
        const memory_date = prompt('Day the memory happened: ');

        const memory = {
            'Name': memory_name,
            'Date': memory_date
        };

        cloud.memories.push(memory);
        console.log('Successfully Stored!');
    }

    else if (choice === '2'){
        const document_name = prompt('Document Name: ');
        const document_self = prompt('Document: ');

        const document_obj = {
            'Name': document_name,
            'Document': document_self
        };

        cloud.documents.push(document_obj);
        console.log('Successfully stored: ' + document_obj.Name);

    }

    else if (choice === '3'){
        const note_name = prompt('Name of this note: ');
        const note_self = prompt('Note: ');

        const note = {
            'Name': note_name,
            'Note': note_self
        };

        cloud.personal.push(note);
        console.log('Process Successfull!');
    }

    else if (choice === '4'){
        const memory_evidence = prompt('Search for a memory... : ')
        let found = false;
        for (const memory of cloud.memories){
            if (memory_evidence === memory.Name){
                found = true;
                console.log('Found!');
                console.log('Memory Name: ' + memory.Name);
                console.log('Memory Date: ' + memory.Date);
            }
        if (!found){
            console.log('NOT FOUND!');
        }
        }
    }

    else if (choice === '5'){
        const document_evidence = prompt('Search for a document... : ')
        let found = false;
        for (const document_obj of cloud.documents){
            if (document_evidence === document_obj.Name){
                found = true;
                console.log('Found!');
                console.log('Document Name: ' + document_obj.Name);
                console.log('Document: ' + document_obj.Document);
            }
        if (!found){
            console.log('Not found!');
        }
        }
    }

    else if (choice === '6'){
        const note_evidence = prompt('Search for a personal note... : ')
        let found = false;
        for (const note of cloud.personal){
            if (note_evidence === note.Name){
                found = true;
                console.log('Found!');
                console.log('Name of Note: ' + note.Name);
                console.log('Note: ' + note.Note);
            }
        if (!found){
            console.log('Not found!');
        }
        }
    }

    else if (choice === '7'){
        console.log('Saving');
        fs.writeFileSync('jsclouddata.json', JSON.stringify(cloud, null, 4));
        console.log('Saved!');
    }

    else if (choice === '8'){
        console.log('Bye!');
        break;
    }

    else{
        console.log('Invalid Option!');
    }

    // COMPLETE
}

// complete!!!