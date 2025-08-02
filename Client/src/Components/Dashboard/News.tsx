import { ChartPie, ChevronDown, CircleAlert, Newspaper } from "lucide-react";
import React from "react";
import NewsCard from "./NewsCard";
import { TFunction } from "i18next";

export default function News({news,t}:{news:any,t:TFunction<"translation", undefined>;}) {
  return (
    <div className="w-[64%] h-full border border-gray-100 rounded-xl p-1">
      <div className="w-[90%] mx-auto text-sm h-[12%] flex justify-between">
        <div className="w-[50%] h-full text-gray-500 gap-[2%] flex">
          <Newspaper
            strokeWidth={2}
            size={20}
            className="mt-[2%]"
            color="black"
          />
          <span className="text-gray-900 mt-[2%] font-medium">
            {t("DASHBOARD.NEWS")} 
          </span>
        </div>
      </div>
      <hr className="mt-[1%] mb-[1%] text-gray-200" />
      <div className="h-[80%] overflow-y-auto">
        {news?.map((news: any) => (
          <NewsCard
            key={news.id}
            title={news.title}
            summery={news.summary}
            text={news.text}
            url={news.url}
            image={news.image}
            publishDate={news.publish_date}
            author={news.author}
            sourceCountry={news.source_country}
            sentiment={news.sentiment}
          />
        ))}
      </div>
      
      {/* <div
        className="w-[90%] mt-[1%] mx-auto h-[10%] flex justify-between "
        style={{ background: "#F0FBFF" }}
      >
        <p className="w-[80%] text-xs mt-[1%]" style={{ color: "#116B97" }}>
          Your weekly spending limit is{" "}
          <span className="font-bold"> $2000</span>.
        </p>

        <CircleAlert
          size={20}
          strokeWidth={3}
          className="mr-[2%]"
          color="#116B97"
        />
      </div> */}
    </div>
  );
}
