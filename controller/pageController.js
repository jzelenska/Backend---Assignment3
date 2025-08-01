
const PostModel = require('../model/PostModel');
const commentModel = require('../model/commentModel')


const HomePage=(req,res)=>{
    PostModel
        .find()
        .populate('CommentID')
        .then(Data => {res.render('Home', {posts:Data})})
        .catch(err => console.log(err))
};

const savePost = (req, res) => {
    const newpost = new PostModel(req.body)
    newpost.save()
        .then(()=>{res.redirect('/')})
        .catch(err => console.log(err));
    
}

const EditPage = (req, res) => {
    const id = req.params.postid
        PostModel.findById(id)   
        .then(Data=>{res.render('EditPage', {post:Data})})
        .catch(err => console.log(err));       
}

const EditPost = (req, res) => {
    const id = req.params.postid
    PostModel.findByIdAndUpdate(id, {title:req.body.title, text:req.body.text})
    .then(()=>{res.redirect('/')})
    .catch(err=>console.log(err))
}
const deletePost = (req,res) => {
    const id = req.params.postid
    PostModel.findByIdAndDelete(id)
    .then(()=>{res.redirect('/')})
    .catch(err=>console.log(err))
    }

    const Back = (req,res) => {
    res.redirect('/');
    };

const saveComment = (req, res) => {
    const Id=req.params.postid
    const newComment = new commentModel(req.body)
    newComment.save()
    .then((comment)=> {
        PostModel.findById(Id)
        .then(post=>{
            post.CommentID.push(comment._id)
            return post.save()
            .then(() => res.redirect('/'))
         })
    })
    .catch(err=>console.log(err))
};  

module.exports = {
    HomePage,
    savePost,
    EditPage,
    EditPost,
    deletePost,
    Back,
    saveComment
}; 