1. What is the difference between var, let, and const?

   1.var আগে থেকে JavaScript এ আছে। এটা পুরো ফাংশন জুড়ে কাজ করে, আর চাইলে একই নামে আবারও ভ্যারিয়েবল বানানো যায়।
   2.let নতুন ভার্সনে এসেছে। এটা শুধু যেখানে লেখা হয় সেই ব্লক পর্যন্ত সীমাবদ্ধ থাকে। একই নামে আবার declare করা যায় না।
   3.const মানে হচ্ছে স্থির। একবার মান সেট করলে সেটা বদলানো যায় না। তবে array বা object হলে ভেতরের জিনিস পরিবর্তন করা যায়।

2)  What is the difference between map(), forEach(), and filter()?

    1.forEach() শুধু লুপের মতো কাজ করে, কোনো নতুন ফলাফল দেয় না।
    2.map() প্রতিটি আইটেম ঘুরে নতুন একটি array বানায়।
    3.filter() শর্ত দিয়ে যেগুলো মিলে শুধু সেগুলো রেখে নতুন array বানায়।

3)  What are arrow functions in ES6?

    1.Arrow function হলো ফাংশন লেখার শর্টকাট পদ্ধতি। আগের মতো লম্বা করে লিখতে হয় না, কয়েকটা সিম্পল চিহ্ন দিয়েই লেখা যায়।

    Normal function
    function add(a, b) {
    return a + b;
    }

    Arrow function এ:
    const add = (a, b) => a + b;

    4. How does destructuring assignment work in ES6?
       Destructuring assignment হলো ES6 এর একটি সুবিধা, যেটা দিয়ে আমরা array বা object থেকে একসাথে অনেকগুলো মান আলাদা ভ্যারিয়েবলে রাখতে পারি।

       👉 আগে আমাদের আলাদাভাবে একেকটা ভ্যারিয়েবলে মান নিতে হতো। এতে কোড বড় হয়ে যেতো। কিন্তু destructuring এ এক লাইনে সহজে কাজ হয়ে যায়।

4)  Explain template literals in ES6. How are they different from string concatenation?

        Template literal হলো ES6 এ আসা string লেখার নতুন পদ্ধতি। আগে যখন কোনো string এর সাথে ভ্যারিয়েবল বা টেক্সট যোগ করতে হতো, তখন আমাদের বারবার + চিহ্ন ব্যবহার করতে হতো। এতে কোড বড় হয়ে যেতো আর পড়তেও বিরক্ত লাগতো।
        কিন্তু template literal এ আমরা backtick (`) ব্যবহার করি। এর ভেতরে ${ } লিখে সরাসরি ভ্যারিয়েবল বা expression বসিয়ে দেওয়া যায়। ফলে কোড অনেক ছোট হয়, আর এক নজরেই বোঝা যায় কী হচ্ছে।
        আরেকটা দারুণ সুবিধা হলো, template literal দিয়ে একাধিক লাইন string খুব সহজে লেখা যায়। আগের মতো আলাদা আলাদা লাইনে ভেঙে লিখতে হয় না।
        👉 সহজ ভাষায় বললে, template literal হলো এমন একটি উপায় যেটা string কাজকে দ্রুত, সুন্দর আর পড়তে সহজ করে দিয়েছে।

        1.কীভাবে আলাদা concatenation থেকে:
        2.আগের মতো + ব্যবহার করতে হয় না।
        3.সরাসরি string এর ভেতরে ভ্যারিয়েবল ব্যবহার করা যায়।
        4.মাল্টি-লাইন string সহজে লেখা যায়।
        5.কোড দেখতে পরিষ্কার আর ঝামেলাহীন।
