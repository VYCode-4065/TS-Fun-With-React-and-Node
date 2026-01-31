interface VishalCardProps {
    name:string;
    profession:string;
}
const VishalCard = ({name,profession}:VishalCardProps) => {
  return (
    <article className="border p-5 rounded-sm shadow-xl shadow-cyan-300 hover:scale-105 duration-300 cursor-pointer">
        <h1>Developer Name : {name}</h1><br />
        <h3>Profession is : {profession}</h3>
    </article>
  )
}

export default VishalCard