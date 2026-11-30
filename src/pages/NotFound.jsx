import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Quilt from '../components/Quilt.jsx';

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container narrow center">
        <Quilt size={120} className="notfound__quilt" />
        <h1 className="display">Page not found</h1>
        <p className="lead">This page has moved or no longer exists.</p>
        <Link className="btn btn--ink" to="/">Home <ArrowRight size={18} /></Link>
      </div>
    </section>
  );
}
