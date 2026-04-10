

const Button = ({label,onclick,disabled}:{label:string; onclick:()=> void; disabled:boolean}) => {
  return (
    <div>
      <button onClick={onclick} disabled= {disabled}>{label}</button>
    </div>
  )
}

export default Button
