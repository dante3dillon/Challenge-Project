async function getData()
    {
        const res = await fetch("https://snowtooth-hotel-api.fly.dev")
        return res.json();
    }
 function HotelBlock({name, capacity})
 {
    return <div>
        <h2>
            {name}
            <p>
                {capacity}
            </p>
        </h2>
    </div>
 }   
export default async function Page() 
{
    const data = await getData();

return (<main> 
    <main>
        <div>
             Hotel Details
             <div>
                {data.map((hotel) => (
                    <HotelBlock key={hotel.id} name={hotel.name} capacity={hotel.capacity}/>
                ))}
             </div>
        </div>
       
    </main>
</main>)
}