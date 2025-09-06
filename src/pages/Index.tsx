import React, { useState } from 'react';

const Index = () => {
  console.log('Index component rendering...');
  
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Transport App</h1>
        <p className="text-muted-foreground">Testing basic render...</p>
      </div>
    </div>
  );
};

export default Index;