import { useEffect } from "react";
import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import SignInForm from "../../components/auth/SignInForm";
import { useNavigate } from "react-router";

<<<<<<< HEAD
export default function SignIn({user}) {
  // const [cookies, setCookies]
  const navigate = useNavigate()
  
  useEffect(() => {
    if(user){
      console.log('token from sign in', user)
      navigate('/')
    }
  }, [user])
=======
export default function SignIn({token}) {
  // const [cookies, setCookies]
  const navigate = useNavigate()
  useEffect(() => {
    if(token){
      console.log('token from sign in', token)
      navigate('/')
    }
  }, [token])
>>>>>>> 08ee73f223edfafd53f9b3fafefb00ec6ae023c8
  return (
    <>
      <PageMeta
        title="React.js SignIn Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js SignIn Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}
