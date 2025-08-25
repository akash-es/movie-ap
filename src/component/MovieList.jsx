import React from "react";
const MovieList = (props) => {
    const Favouritecomponent = props.FavouriteComponent;

    return (
        <>

            {props?.movies?.map((movie, index) => (

                <div className="col-12 col-md-4 col-lg-4">
                    <div className="image-container">
                        <img src={movie.Poster} alt="movie" className="img-fluid"></img>
                        <div
                            onClick={() => props.handleFavouritesClick(movie)}
                            className="overlay d-flex align-items-center justify-content-center">
                            <Favouritecomponent />
                        </div>
                    </div>
                </div>



            ))}




        </>
    );

};


export default MovieList;