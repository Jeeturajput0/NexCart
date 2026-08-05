const nodemailer=async(to,subject,text)=>{
    try{
        const transporter =nomdemailer.createTransport({serive:'Gmail',
            auth:{
                user:process.env.Email_USER,
                pass:process.env.Email_PASS,
            }
        })
        const mailOptions={
              from:process.env.Email_USER,
              to ,subject,
              text
        }
        await transporter.sendMail(mailOptions)
    }catch(error){
        res.status(400).json({
            message:'emial not send'
        })
    }

}