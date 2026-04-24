import React, { useState, useEffect } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./spinner";
import PropTypes from "prop-types";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const updateNews = async () => {
    props.setProgress(10); // 🔥 start

    setLoading(true);

    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=37a43214263a43c6b22807a7f723d656&page=${page}&pageSize=${props.pageSize}`;

    let data = await fetch(url);

    props.setProgress(40); // 🔥 fetching done

    let parsedData = await data.json();

    props.setProgress(70); // 🔥 parsing done

    setArticles(parsedData.articles || []);
    setTotalResults(parsedData.totalResults || 0);
    setLoading(false);

    props.setProgress(100); // 🔥 finish
  };

  // componentDidMount + componentDidUpdate replacement
  useEffect(() => {
    document.title = `${props.category} - NewsMonkey`;
    updateNews();
  }, [page, props.category]); // page change ya category change pe call

  const handleprevclick = () => {
    setPage(page - 1);
  };

  const handlenextclick = () => {
    setPage(page + 1);
  };

  return (
    <div className="container my-3">
      <h1 className="text-center" style={{ margin: "30px 0",marginTop: "90px" }}>
        NewsMonkey - Top {props.category} Headlines
      </h1>

      {loading && <Spinner />}

      <div className="row">
        {!loading &&
          articles.map((element) => {
            return (
              <div className="col-md-4" key={element.url}>
                <NewsItem
                  title={element.title || "Untitled"}
                  description={element.description || "No Description"}
                  imageurl={element.urlToImage}
                  newurl={element.url}
                  author={element.author || "Unknown"}
                  date={
                    element.publishedAt
                      ? new Date(element.publishedAt).toGMTString()
                      : "Unknown"
                  }
                  source={element.source?.name || "Unknown"}
                />
              </div>
            );
          })}
      </div>

      <div className="container d-flex justify-content-between">
        <button
          disabled={page <= 1}
          className="btn btn-dark"
          onClick={handleprevclick}
        >
          &larr; Previous
        </button>

        <button
          disabled={page + 1 > Math.ceil(totalResults / props.pageSize)}
          className="btn btn-dark"
          onClick={handlenextclick}
        >
          Next &rarr;
        </button>
      </div>
    </div>
  );
};

News.defaultProps = {
  country: "in",
  pageSize: 8,
  category: "general",
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
};

export default News;
