const mongoose = require('mongoose');

const Schema = mongoose.Schema;
const PostSchema = new Schema({
    title: {
        type: String,
        required: true

    },
    text: {
        type: String,
        required: true,
        min :[25, "Post should be minimum 25 character"]
    
    },
    CommentID: [{
        type: mongoose.Types.ObjectId,
        ref: 'Comment'
    }]
},
{timestamps: true}
);

const PostModel = mongoose.model('Post', PostSchema);

module.exports = PostModel